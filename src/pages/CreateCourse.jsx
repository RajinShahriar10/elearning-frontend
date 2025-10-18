import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Upload, Plus, X, Save } from 'lucide-react';
import toast from 'react-hot-toast';
import { courseAPI } from '../utils/api';
import { useAuth } from '../context/AuthContext';

const CreateCourse = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    difficulty: 'beginner',
    price: 0,
    thumbnail: null,
    targetClass: [],
    boardCategory: 'None',
    modules: [
      {
        title: '',
        lessons: [
          {
            title: '',
            type: 'video',
            content: '',
            duration: 0,
            resources: []
          }
        ]
      }
    ]
  });
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('Form submitted');
    console.log('User:', user);
    
    if (!user || user.role !== 'instructor') {
      toast.error('Only instructors can create courses');
      return;
    }

    // Validate required fields
    if (!formData.title || !formData.description || !formData.category) {
      toast.error('Please fill in all required fields');
      return;
    }

    // Validate modules
    if (!formData.modules || formData.modules.length === 0) {
      toast.error('Please add at least one module');
      return;
    }

    setLoading(true);
    try {
      const formDataToSend = new FormData();

      // Add basic course data as strings
      formDataToSend.append('title', formData.title);
      formDataToSend.append('description', formData.description);
      formDataToSend.append('category', formData.category);
      formDataToSend.append('difficulty', formData.difficulty);
      formDataToSend.append('price', formData.price.toString());
      formDataToSend.append('boardCategory', formData.boardCategory);
      
      // Add target classes as JSON array
      if (formData.targetClass.length > 0) {
        formDataToSend.append('targetClass', JSON.stringify(formData.targetClass));
      }

      // Add modules as JSON string
      formDataToSend.append('modules', JSON.stringify(formData.modules));

      // Add thumbnail file if exists
      if (formData.thumbnail) {
        formDataToSend.append('thumbnail', formData.thumbnail);
      }

      console.log('Sending course data...');
      const response = await courseAPI.createCourse(formDataToSend);
      console.log('Course created:', response.data);
      
      toast.success('Course created successfully!');
      navigate('/instructor/dashboard');
    } catch (error) {
      console.error('Course creation error:', error);
      console.error('Error response:', error.response);
      const message = error.response?.data?.message || error.message || 'Failed to create course';
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const addModule = () => {
    setFormData({
      ...formData,
      modules: [
        ...formData.modules,
        {
          title: '',
          lessons: [
            {
              title: '',
              type: 'video',
              content: '',
              duration: 0,
              resources: []
            }
          ]
        }
      ]
    });
  };

  const removeModule = (moduleIndex) => {
    if (formData.modules.length > 1) {
      const newModules = formData.modules.filter((_, index) => index !== moduleIndex);
      setFormData({ ...formData, modules: newModules });
    }
  };

  const addLesson = (moduleIndex) => {
    const newModules = [...formData.modules];
    newModules[moduleIndex].lessons.push({
      title: '',
      type: 'video',
      content: '',
      duration: 0,
      resources: []
    });
    setFormData({ ...formData, modules: newModules });
  };

  const removeLesson = (moduleIndex, lessonIndex) => {
    if (formData.modules[moduleIndex].lessons.length > 1) {
      const newModules = [...formData.modules];
      newModules[moduleIndex].lessons = newModules[moduleIndex].lessons.filter((_, index) => index !== lessonIndex);
      setFormData({ ...formData, modules: newModules });
    }
  };

  const updateModule = (moduleIndex, field, value) => {
    const newModules = [...formData.modules];
    newModules[moduleIndex][field] = value;
    setFormData({ ...formData, modules: newModules });
  };

  const updateLesson = (moduleIndex, lessonIndex, field, value) => {
    const newModules = [...formData.modules];
    newModules[moduleIndex].lessons[lessonIndex][field] = value;
    setFormData({ ...formData, modules: newModules });
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card"
        >
          <div className="flex items-center space-x-3 mb-8">
            <BookOpen className="h-8 w-8 text-primary-600" />
            <h1 className="text-3xl font-bold">Create New Course</h1>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Basic Course Information */}
            <div className="space-y-6">
              <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 border-b border-gray-200 dark:border-gray-700 pb-2">
                Course Information
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Course Title</label>
                  <input
                    type="text"
                    required
                    className="input-field"
                    placeholder="Enter course title"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  />
                </div>

                <div>
  <label className="block text-sm font-medium mb-2">Category</label>
  <select
    required
    className="input-field"
    value={formData.category}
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
                  <label className="block text-sm font-medium mb-2">Difficulty Level</label>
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

                <div>
                  <label className="block text-sm font-medium mb-2">Target Classes (Optional)</label>
                  <select
                    multiple
                    className="input-field"
                    value={formData.targetClass}
                    onChange={(e) => {
                      const selected = Array.from(e.target.selectedOptions, option => parseInt(option.value));
                      setFormData({ ...formData, targetClass: selected });
                    }}
                  >
                    <option value={6}>Class 6</option>
                    <option value={7}>Class 7</option>
                    <option value={8}>Class 8</option>
                    <option value={9}>Class 9</option>
                    <option value={10}>Class 10</option>
                    <option value={11}>Class 11</option>
                    <option value={12}>Class 12</option>
                  </select>
                  <p className="text-sm text-gray-500 mt-1">Hold Ctrl/Cmd to select multiple classes</p>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Board Exam Category</label>
                  <select
                    className="input-field"
                    value={formData.boardCategory}
                    onChange={(e) => setFormData({ ...formData, boardCategory: e.target.value })}
                  >
                    <option value="None">None</option>
                    <option value="SSC">SSC (Class 9-10)</option>
                    <option value="HSC">HSC (Class 11-12)</option>
                  </select>
                  <p className="text-sm text-gray-500 mt-1">Select if this is a board exam preparation course</p>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Price (Free)</label>
                  <input
                    type="number"
                    className="input-field"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) || 0 })}
                    min="0"
                    step="0.01"
                  />
                  <p className="text-sm text-gray-500 mt-1">All courses are free on this platform</p>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Course Description</label>
                <textarea
                  required
                  rows={4}
                  className="input-field"
                  placeholder="Describe your course..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>

              <div className="relative z-50">
                <label className="block text-sm font-medium mb-2">Course Thumbnail</label>
                <div className="space-y-3">
                  <div className="relative">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files[0];
                        if (file) {
                          setFormData({ ...formData, thumbnail: file });
                          console.log('Thumbnail selected:', file.name);
                          toast.success('Thumbnail selected: ' + file.name);
                        }
                      }}
                      className="block w-full text-sm text-gray-900 dark:text-gray-100 border-2 border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer bg-white dark:bg-gray-700 hover:border-primary-500 focus:outline-none focus:border-primary-500 p-3 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-primary-600 file:text-white hover:file:bg-primary-700 file:cursor-pointer"
                      style={{ zIndex: 100, position: 'relative' }}
                    />
                  </div>
                  {formData.thumbnail && (
                    <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                      <p className="text-sm text-green-800 dark:text-green-200 font-semibold">
                        ✓ Selected: {formData.thumbnail.name}
                      </p>
                      <p className="text-xs text-green-600 dark:text-green-400 mt-1">
                        Size: {(formData.thumbnail.size / 1024).toFixed(2)} KB
                      </p>
                    </div>
                  )}
                  <p className="text-sm text-gray-500">
                    Click "Choose File" button above to upload a course thumbnail (JPG, PNG, or GIF)
                  </p>
                </div>
              </div>
            </div>

            {/* Course Modules */}
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 border-b border-gray-200 dark:border-gray-700 pb-2">
                  Course Modules
                </h2>
                <button
                  type="button"
                  onClick={addModule}
                  className="btn-primary flex items-center space-x-2"
                >
                  <Plus className="h-4 w-4" />
                  <span>Add Module</span>
                </button>
              </div>

              {formData.modules.map((module, moduleIndex) => (
                <motion.div
                  key={moduleIndex}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="border border-gray-200 dark:border-gray-700 rounded-lg p-6"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold">Module {moduleIndex + 1}</h3>
                    {formData.modules.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeModule(moduleIndex)}
                        className="text-red-500 hover:text-red-700 p-1"
                      >
                        <X className="h-5 w-5" />
                      </button>
                    )}
                  </div>

                  <div className="mb-4">
                    <label className="block text-sm font-medium mb-2">Module Title</label>
                    <input
                      type="text"
                      required
                      className="input-field"
                      placeholder="Module title"
                      value={module.title}
                      onChange={(e) => updateModule(moduleIndex, 'title', e.target.value)}
                    />
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium">Lessons</h4>
                      <button
                        type="button"
                        onClick={() => addLesson(moduleIndex)}
                        className="btn-secondary flex items-center space-x-2 text-sm"
                      >
                        <Plus className="h-3 w-3" />
                        <span>Add Lesson</span>
                      </button>
                    </div>

                    {module.lessons.map((lesson, lessonIndex) => (
                      <div key={lessonIndex} className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                        <div className="flex items-center justify-between mb-3">
                          <h5 className="font-medium">Lesson {lessonIndex + 1}</h5>
                          {module.lessons.length > 1 && (
                            <button
                              type="button"
                              onClick={() => removeLesson(moduleIndex, lessonIndex)}
                              className="text-red-500 hover:text-red-700 p-1"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          )}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium mb-1">Lesson Title</label>
                            <input
                              type="text"
                              required
                              className="input-field"
                              placeholder="Lesson title"
                              value={lesson.title}
                              onChange={(e) => updateLesson(moduleIndex, lessonIndex, 'title', e.target.value)}
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-medium mb-1">Type</label>
                            <select
                              className="input-field"
                              value={lesson.type}
                              onChange={(e) => updateLesson(moduleIndex, lessonIndex, 'type', e.target.value)}
                            >
                              <option value="video">Video</option>
                              <option value="text">Text</option>
                              <option value="quiz">Quiz</option>
                            </select>
                          </div>

                          <div className="md:col-span-2">
                            <label className="block text-sm font-medium mb-1">Content</label>
                            {lesson.type === 'video' ? (
                              <input
                                type="url"
                                className="input-field"
                                placeholder="Video URL"
                                value={lesson.content}
                                onChange={(e) => updateLesson(moduleIndex, lessonIndex, 'content', e.target.value)}
                              />
                            ) : (
                              <textarea
                                rows={3}
                                className="input-field"
                                placeholder="Lesson content"
                                value={lesson.content}
                                onChange={(e) => updateLesson(moduleIndex, lessonIndex, 'content', e.target.value)}
                              />
                            )}
                          </div>

                          <div>
                            <label className="block text-sm font-medium mb-1">Duration (minutes)</label>
                            <input
                              type="number"
                              className="input-field"
                              placeholder="0"
                              value={lesson.duration}
                              onChange={(e) => updateLesson(moduleIndex, lessonIndex, 'duration', parseInt(e.target.value) || 0)}
                              min="0"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Submit Button */}
            <div className="flex items-center justify-end space-x-4 pt-6 border-t border-gray-200 dark:border-gray-700">
              <button
                type="button"
                onClick={() => navigate('/instructor/dashboard')}
                className="btn-secondary"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="btn-primary flex items-center space-x-2"
              >
                {loading ? (
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                ) : (
                  <Save className="h-5 w-5" />
                )}
                <span>{loading ? 'Creating...' : 'Create Course'}</span>
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default CreateCourse;
