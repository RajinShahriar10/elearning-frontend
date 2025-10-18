import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useParams } from 'react-router-dom';
import { BookOpen, Upload, Plus, X, Save, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';
import { courseAPI } from '../utils/api';
import { useAuth } from '../context/AuthContext';

const EditCourse = () => {
  const { id } = useParams();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    difficulty: 'beginner',
    price: 0,
    thumbnail: null,
    targetClass: [],
    boardCategory: 'None',
    modules: []
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchCourse();
  }, [id]);

  const [existingThumbnail, setExistingThumbnail] = useState(null);

  const fetchCourse = async () => {
    try {
      const response = await courseAPI.getCourse(id);
      const course = response.data.data;
      setExistingThumbnail(course.thumbnail);
      setFormData({
        title: course.title,
        description: course.description,
        category: course.category,
        difficulty: course.difficulty,
        price: course.price,
        thumbnail: null,
        targetClass: course.targetClass || [],
        boardCategory: course.boardCategory || 'None',
        modules: course.modules || []
      });
    } catch (error) {
      toast.error('Failed to load course');
      navigate('/instructor/dashboard');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!user || user.role !== 'instructor') {
      toast.error('Only instructors can edit courses');
      return;
    }

    setSaving(true);
    try {
      const formDataToSend = new FormData();
      formDataToSend.append('title', formData.title);
      formDataToSend.append('description', formData.description);
      formDataToSend.append('category', formData.category);
      formDataToSend.append('difficulty', formData.difficulty);
      formDataToSend.append('price', formData.price.toString());
      formDataToSend.append('boardCategory', formData.boardCategory);
      
      if (formData.targetClass.length > 0) {
        formDataToSend.append('targetClass', JSON.stringify(formData.targetClass));
      }

      formDataToSend.append('modules', JSON.stringify(formData.modules));

      if (formData.thumbnail) {
        formDataToSend.append('thumbnail', formData.thumbnail);
      }

      await courseAPI.updateCourse(id, formDataToSend);
      toast.success('Course updated successfully!');
      navigate('/instructor/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update course');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center mb-8">
            <button
              onClick={() => navigate('/instructor/dashboard')}
              className="mr-4 p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg"
            >
              <ArrowLeft className="h-6 w-6" />
            </button>
            <h1 className="text-3xl font-bold">Edit Course</h1>
          </div>

          <form onSubmit={handleSubmit} className="card space-y-6">
            {/* Basic Information */}
            <div>
              <h2 className="text-xl font-semibold mb-4">Basic Information</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Course Title *</label>
                  <input
                    type="text"
                    required
                    className="input-field"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Description *</label>
                  <textarea
                    required
                    rows={4}
                    className="input-field"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
  <label className="block text-sm font-medium mb-2">Category</label>
  <select
    required
    className="input-field"
    value={formData.category || ''}
    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
  >
    <option value="">Select Category</option>
    <option value="Class 6">Class 6</option>
    <option value="Class 7">Class 7</option>
    <option value="Class 8">Class 8</option>
    <option value="Class 9">Class 9</option>
    <option value="Class 10 SSC">Class 10 (SSC)</option>
    <option value="Class 11">Class 11</option>
    <option value="Class 12 HSC">Class 12 (HSC)</option>
  </select>
</div>


                  <div>
                    <label className="block text-sm font-medium mb-2">Difficulty</label>
                    <select
                      className="input-field"
                      value={formData.difficulty}
                      onChange={(e) => setFormData({ ...formData, difficulty: e.target.value })}
                    >
                      <option value="beginner">Beginner</option>
                      <option value="intermediate">Intermediate</option>
                      <option value="advanced">Advanced</option>
                    </select>
                  </div>
                </div>

                <div className="relative z-50">
                  <label className="block text-sm font-medium mb-2">Course Thumbnail (Optional)</label>
                  <div className="space-y-3">
                    {existingThumbnail && !formData.thumbnail && (
                      <div className="mb-3">
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Current Thumbnail:</p>
                        <img 
                          src={`http://localhost:5000${existingThumbnail}`} 
                          alt="Current thumbnail"
                          className="w-48 h-32 object-cover rounded-lg border-2 border-gray-300 dark:border-gray-600"
                          onError={(e) => {
                            e.target.style.display = 'none';
                            e.target.nextSibling.style.display = 'block';
                          }}
                        />
                        <p className="text-xs text-gray-500 mt-1" style={{display: 'none'}}>
                          Thumbnail not found
                        </p>
                      </div>
                    )}
                    <div className="relative">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          const file = e.target.files[0];
                          if (file) {
                            setFormData({ ...formData, thumbnail: file });
                            console.log('Thumbnail selected:', file.name);
                            toast.success('New thumbnail selected: ' + file.name);
                          }
                        }}
                        className="block w-full text-sm text-gray-900 dark:text-gray-100 border-2 border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer bg-white dark:bg-gray-700 hover:border-primary-500 focus:outline-none focus:border-primary-500 p-3 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-primary-600 file:text-white hover:file:bg-primary-700 file:cursor-pointer"
                        style={{ zIndex: 100, position: 'relative' }}
                      />
                    </div>
                    {formData.thumbnail && (
                      <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                        <p className="text-sm text-green-800 dark:text-green-200 font-semibold">
                          ✓ New thumbnail selected: {formData.thumbnail.name}
                        </p>
                        <p className="text-xs text-green-600 dark:text-green-400 mt-1">
                          Size: {(formData.thumbnail.size / 1024).toFixed(2)} KB
                        </p>
                      </div>
                    )}
                    <p className="text-sm text-gray-500">
                      {existingThumbnail ? 'Upload a new file to replace the current thumbnail' : 'Click "Choose File" to upload a thumbnail'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-end space-x-4">
              <button
                type="button"
                onClick={() => navigate('/instructor/dashboard')}
                className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="btn-primary flex items-center space-x-2"
              >
                {saving ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    <span>Saving...</span>
                  </>
                ) : (
                  <>
                    <Save className="h-5 w-5" />
                    <span>Save Changes</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default EditCourse;
