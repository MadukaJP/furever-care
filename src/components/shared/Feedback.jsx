import React, { useState } from 'react';
import { Star, MessageCircle, Send } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const Feedback = () => {
  const { addToast } = useApp();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    feedbackType: 'general',
    rating: 5,
    subject: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    addToast("Thank you for your feedback! We appreciate your input and will review it soon.");
    
    setFormData({
      name: '',
      email: '',
      feedbackType: 'general',
      rating: 5,
      subject: '',
      message: ''
    });
  };

  const feedbackTypes = [
    { value: 'general', label: 'General Feedback' },
    { value: 'bug', label: 'Bug Report' },
    { value: 'feature', label: 'Feature Request' },
    { value: 'support', label: 'Support Request' },
    { value: 'compliment', label: 'Compliment' }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-sage-500  rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
            <MessageCircle className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold  mb-4">Share Your Feedback</h1>
          <p className=" text-lg">
            We'd love to hear about your experience with FurEver Care
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-surface rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold mb-4">Tell Us What You Think</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="text-sm font-medium block mb-1">Name *</label>
                    <input
                      id="name"
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      placeholder="Your full name"
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-sage-500"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="text-sm font-medium block mb-1">Email *</label>
                    <input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      placeholder="your.email@example.com"
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-sage-500"
                    />
                  </div>
                </div>

                <div>
                  <span className="text-sm font-medium mb-3 block">Feedback Type *</span>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                    {feedbackTypes.map((type) => (
                      <label key={type.value} className="flex items-center space-x-2 p-2 rounded border hover:bg-gray-50 cursor-pointer">
                        <input
                          type="radio"
                          value={type.value}
                          checked={formData.feedbackType === type.value}
                          onChange={(e) => setFormData({...formData, feedbackType: e.target.value})}
                          className="form-radio text-sage-500"
                        />
                        <span className="text-sm">{type.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-sm font-medium mb-3 block">Overall Rating</span>
                  <div className="flex items-center space-x-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setFormData({...formData, rating: star})}
                        className="transition-transform hover:scale-110"
                      >
                        <Star 
                          className={`w-8 h-8 ${
                            star <= formData.rating 
                              ? 'text-yellow-400 fill-yellow-400' 
                              : 'text-gray-400'
                          }`}
                        />
                      </button>
                    ))}
                    <span className="ml-4 ">
                      {formData.rating} out of 5 stars
                    </span>
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="text-sm font-medium block mb-1">Subject</label>
                  <input
                    id="subject"
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({...formData, subject: e.target.value})}
                    placeholder="Brief summary of your feedback"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-sage-500"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="text-sm font-medium block mb-1">Message *</label>
                  <textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    placeholder="Please share your detailed feedback here..."
                    rows={6}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-sage-500 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-sage-500  text-white px-4 py-2 rounded-md hover:scale-105 transition-transform disabled:opacity-50"
                  disabled={!formData.name || !formData.email || !formData.message}
                >
                  <Send className="w-4 h-4 mr-2 inline" />
                  Send Feedback
                </button>
              </form>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-surface rounded-lg shadow-md p-6">
              <h2 className="text-lg font-semibold mb-4">Other Ways to Reach Us</h2>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold  mb-1">Email Support</h4>
                  <p className="text-sm ">support@furevercare.com</p>
                </div>
                <div>
                  <h4 className="font-semibold  mb-1">Phone Support</h4>
                  <p className="text-sm ">(555) 123-PETS</p>
                </div>
                <div>
                  <h4 className="font-semibold  mb-1">Live Chat</h4>
                  <p className="text-sm ">Available 24/7 on our website</p>
                </div>
              </div>
            </div>

            <div className="bg-surface rounded-lg shadow-md p-6">
              <h2 className="text-lg font-semibold mb-4">Quick Questions?</h2>
              <div className="space-y-3">
                <div>
                  <h4 className="font-semibold  text-sm mb-1">Response Time</h4>
                  <p className="text-xs ">We typically respond within 24 hours</p>
                </div>
                <div>
                  <h4 className="font-semibold  text-sm mb-1">Bug Reports</h4>
                  <p className="text-xs ">Include browser and device info for faster resolution</p>
                </div>
                <div>
                  <h4 className="font-semibold  text-sm mb-1">Feature Requests</h4>
                  <p className="text-xs ">All suggestions are reviewed by our product team</p>
                </div>
              </div>
            </div>

            <div className="bg-surface rounded-lg shadow-md p-6">
              <div className="text-center">
                <div className="flex justify-center mb-3">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-sm  italic mb-3">
                  "FurEver Care has been a game-changer for managing my pet's health. The platform is intuitive and helpful!"
                </p>
                <p className="text-xs font-medium ">- Sarah M., Pet Owner</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Feedback;