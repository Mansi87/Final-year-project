import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function ArchitectureDoc() {
  const [openSections, setOpenSections] = useState({
    overview: true,
    userFlow: false,
    systemArch: false,
    database: false,
    api: false,
    chat: false,
    ai: false,
    deployment: false
  });

  const toggleSection = (section) => {
    setOpenSections(prev => ({...prev, [section]: !prev[section]}));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Student Marketplace
          </h1>
          <p className="text-xl text-gray-600">Complete System Architecture Design Document</p>
          <div className="mt-4 inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium">
            College-Specific Second-Hand Product Marketplace with AI
          </div>
        </div>

        <div className="mb-4 border border-gray-300 rounded-lg overflow-hidden">
          <button
            onClick={() => toggleSection('overview')}
            className="w-full px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold text-left flex justify-between items-center hover:from-blue-700 hover:to-purple-700 transition"
          >
            <span className="text-lg">Project Overview</span>
            {openSections.overview ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
          </button>
          {openSections.overview && (
            <div className="p-6 bg-white">
              <div className="space-y-4">
                <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded">
                  <h3 className="font-bold text-blue-900 mb-2">What is this app?</h3>
                  <p className="text-gray-700">
                    A college-specific marketplace where students can buy and sell second-hand products. 
                    Features Tinder-style swipe interface, real-time chat, and AI-powered price recommendations.
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-green-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-green-900 mb-2">Key Features</h4>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>Tinder-style swipe interface</li>
                      <li>Real-time chat</li>
                      <li>AI price recommendation</li>
                      <li>College email verification</li>
                      <li>Physical meetup coordination</li>
                      <li>AI chatbot support</li>
                    </ul>
                  </div>

                  <div className="bg-purple-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-purple-900 mb-2">Target Users</h4>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>College students (buyers)</li>
                      <li>Seniors selling items</li>
                      <li>One college initially</li>
                      <li>Verified via college email</li>
                    </ul>
                  </div>
                </div>

                <div className="bg-yellow-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-yellow-900 mb-2">Tech Stack</h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-2 text-sm">
                    <div className="bg-white p-2 rounded shadow-sm">
                      <div className="font-medium text-blue-600">Frontend</div>
                      <div className="text-gray-600">React + Tailwind</div>
                    </div>
                    <div className="bg-white p-2 rounded shadow-sm">
                      <div className="font-medium text-green-600">Backend</div>
                      <div className="text-gray-600">Spring Boot</div>
                    </div>
                    <div className="bg-white p-2 rounded shadow-sm">
                      <div className="font-medium text-purple-600">Database</div>
                      <div className="text-gray-600">PostgreSQL</div>
                    </div>
                    <div className="bg-white p-2 rounded shadow-sm">
                      <div className="font-medium text-orange-600">AI Model</div>
                      <div className="text-gray-600">Python Flask</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="mb-4 border border-gray-300 rounded-lg overflow-hidden">
          <button
            onClick={() => toggleSection('userFlow')}
            className="w-full px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold text-left flex justify-between items-center hover:from-blue-700 hover:to-purple-700 transition"
          >
            <span className="text-lg">User Flow Diagram</span>
            {openSections.userFlow ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
          </button>
          {openSections.userFlow && (
            <div className="p-6 bg-white">
              <div className="space-y-4">
                <p className="text-gray-700 mb-4">Journey from registration to transaction:</p>
                
                <div className="bg-white border-2 border-gray-200 rounded-lg p-6">
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold">1</div>
                      <div className="flex-1 bg-blue-50 p-3 rounded-lg">
                        <div className="font-semibold text-blue-900">Registration</div>
                        <div className="text-sm text-gray-600">Sign up with college email and verify</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-purple-500 text-white rounded-full flex items-center justify-center font-bold">2</div>
                      <div className="flex-1 bg-purple-50 p-3 rounded-lg">
                        <div className="font-semibold text-purple-900">Browse Products</div>
                        <div className="text-sm text-gray-600">Swipe right to like or left to skip</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-green-500 text-white rounded-full flex items-center justify-center font-bold">3</div>
                      <div className="flex-1 bg-green-50 p-3 rounded-lg">
                        <div className="font-semibold text-green-900">View Liked Products</div>
                        <div className="text-sm text-gray-600">Access saved items and details</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-orange-500 text-white rounded-full flex items-center justify-center font-bold">4</div>
                      <div className="flex-1 bg-orange-50 p-3 rounded-lg">
                        <div className="font-semibold text-orange-900">Real-time Chat</div>
                        <div className="text-sm text-gray-600">Message seller and negotiate</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-red-500 text-white rounded-full flex items-center justify-center font-bold">5</div>
                      <div className="flex-1 bg-red-50 p-3 rounded-lg">
                        <div className="font-semibold text-red-900">Complete Transaction</div>
                        <div className="text-sm text-gray-600">Meet on campus and complete payment</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="mb-4 border border-gray-300 rounded-lg overflow-hidden">
          <button
            onClick={() => toggleSection('systemArch')}
            className="w-full px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold text-left flex justify-between items-center hover:from-blue-700 hover:to-purple-700 transition"
          >
            <span className="text-lg">System Architecture</span>
            {openSections.systemArch ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
          </button>
          {openSections.systemArch && (
            <div className="p-6 bg-white">
              <div className="space-y-6">
                <p className="text-gray-700">High-level component interaction:</p>

                <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-6 rounded-lg border-2 border-gray-300">
                  <div className="mb-6">
                    <div className="bg-blue-600 text-white px-4 py-2 rounded-t-lg font-semibold">
                      CLIENT LAYER
                    </div>
                    <div className="bg-white border-2 border-blue-600 rounded-b-lg p-4">
                      <div className="grid grid-cols-3 gap-3 text-sm">
                        <div className="bg-blue-50 p-3 rounded text-center">
                          <div className="font-semibold text-blue-900">React App</div>
                        </div>
                        <div className="bg-blue-50 p-3 rounded text-center">
                          <div className="font-semibold text-blue-900">Tailwind CSS</div>
                        </div>
                        <div className="bg-blue-50 p-3 rounded text-center">
                          <div className="font-semibold text-blue-900">Context API</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mb-6">
                    <div className="bg-green-600 text-white px-4 py-2 rounded-t-lg font-semibold">
                      APPLICATION LAYER
                    </div>
                    <div className="bg-white border-2 border-green-600 rounded-b-lg p-4">
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div className="bg-green-50 p-3 rounded">
                          <div className="font-semibold text-green-900">REST API</div>
                          <div className="text-xs text-gray-600">Spring Boot</div>
                        </div>
                        <div className="bg-green-50 p-3 rounded">
                          <div className="font-semibold text-green-900">WebSocket</div>
                          <div className="text-xs text-gray-600">Real-time chat</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mb-6">
                    <div className="bg-purple-600 text-white px-4 py-2 rounded-t-lg font-semibold">
                      DATA LAYER
                    </div>
                    <div className="bg-white border-2 border-purple-600 rounded-b-lg p-4">
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div className="bg-purple-50 p-3 rounded">
                          <div className="font-semibold text-purple-900">PostgreSQL</div>
                        </div>
                        <div className="bg-purple-50 p-3 rounded">
                          <div className="font-semibold text-purple-900">Cloudinary</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="bg-orange-600 text-white px-4 py-2 rounded-t-lg font-semibold">
                      EXTERNAL SERVICES
                    </div>
                    <div className="bg-white border-2 border-orange-600 rounded-b-lg p-4">
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div className="bg-orange-50 p-3 rounded">
                          <div className="font-semibold text-orange-900">Flask API</div>
                          <div className="text-xs text-gray-600">AI Price Model</div>
                        </div>
                        <div className="bg-orange-50 p-3 rounded">
                          <div className="font-semibold text-orange-900">OpenAI API</div>
                          <div className="text-xs text-gray-600">Chatbot</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="mb-4 border border-gray-300 rounded-lg overflow-hidden">
          <button
            onClick={() => toggleSection('database')}
            className="w-full px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold text-left flex justify-between items-center hover:from-blue-700 hover:to-purple-700 transition"
          >
            <span className="text-lg">Database Schema</span>
            {openSections.database ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
          </button>
          {openSections.database && (
            <div className="p-6 bg-white">
              <div className="space-y-4">
                <p className="text-gray-700 mb-4">PostgreSQL database tables:</p>

                <div className="bg-white p-4 border-2 border-blue-500 rounded-lg">
                  <h3 className="font-bold text-blue-600 mb-3">users</h3>
                  <div className="text-sm space-y-1 text-gray-700">
                    <div>id (UUID, PK)</div>
                    <div>email (VARCHAR, UNIQUE)</div>
                    <div>password_hash (VARCHAR)</div>
                    <div>full_name (VARCHAR)</div>
                    <div>phone (VARCHAR)</div>
                    <div>college_id (UUID, FK)</div>
                    <div>profile_pic_url (VARCHAR)</div>
                    <div>is_verified (BOOLEAN)</div>
                    <div>rating (DECIMAL)</div>
                    <div>created_at, updated_at (TIMESTAMP)</div>
                  </div>
                </div>

                <div className="bg-white p-4 border-2 border-green-500 rounded-lg">
                  <h3 className="font-bold text-green-600 mb-3">products</h3>
                  <div className="text-sm space-y-1 text-gray-700">
                    <div>id (UUID, PK)</div>
                    <div>seller_id (UUID, FK)</div>
                    <div>title (VARCHAR)</div>
                    <div>description (TEXT)</div>
                    <div>category (VARCHAR)</div>
                    <div>condition (VARCHAR)</div>
                    <div>original_price (DECIMAL)</div>
                    <div>selling_price (DECIMAL)</div>
                    <div>ai_suggested_price (DECIMAL)</div>
                    <div>age_months (INTEGER)</div>
                    <div>images (TEXT ARRAY)</div>
                    <div>is_sold (BOOLEAN)</div>
                    <div>college_id (UUID, FK)</div>
                    <div>created_at, updated_at (TIMESTAMP)</div>
                  </div>
                </div>

                <div className="bg-white p-4 border-2 border-purple-500 rounded-lg">
                  <h3 className="font-bold text-purple-600 mb-3">likes</h3>
                  <div className="text-sm space-y-1 text-gray-700">
                    <div>id (UUID, PK)</div>
                    <div>user_id (UUID, FK)</div>
                    <div>product_id (UUID, FK)</div>
                    <div>created_at (TIMESTAMP)</div>
                  </div>
                </div>

                <div className="bg-white p-4 border-2 border-orange-500 rounded-lg">
                  <h3 className="font-bold text-orange-600 mb-3">chat_messages</h3>
                  <div className="text-sm space-y-1 text-gray-700">
                    <div>id (UUID, PK)</div>
                    <div>conversation_id (UUID)</div>
                    <div>sender_id (UUID, FK)</div>
                    <div>receiver_id (UUID, FK)</div>
                    <div>product_id (UUID, FK)</div>
                    <div>message (TEXT)</div>
                    <div>is_read (BOOLEAN)</div>
                    <div>created_at (TIMESTAMP)</div>
                  </div>
                </div>

                <div className="bg-white p-4 border-2 border-red-500 rounded-lg">
                  <h3 className="font-bold text-red-600 mb-3">transactions</h3>
                  <div className="text-sm space-y-1 text-gray-700">
                    <div>id (UUID, PK)</div>
                    <div>product_id (UUID, FK)</div>
                    <div>buyer_id (UUID, FK)</div>
                    <div>seller_id (UUID, FK)</div>
                    <div>final_price (DECIMAL)</div>
                    <div>payment_method (VARCHAR)</div>
                    <div>meetup_location (VARCHAR)</div>
                    <div>buyer_rating, seller_rating (INTEGER)</div>
                    <div>completed_at (TIMESTAMP)</div>
                  </div>
                </div>

                <div className="bg-white p-4 border-2 border-indigo-500 rounded-lg">
                  <h3 className="font-bold text-indigo-600 mb-3">colleges</h3>
                  <div className="text-sm space-y-1 text-gray-700">
                    <div>id (UUID, PK)</div>
                    <div>name (VARCHAR, UNIQUE)</div>
                    <div>email_domain (VARCHAR, UNIQUE)</div>
                    <div>location (VARCHAR)</div>
                    <div>is_active (BOOLEAN)</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="mb-4 border border-gray-300 rounded-lg overflow-hidden">
          <button
            onClick={() => toggleSection('api')}
            className="w-full px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold text-left flex justify-between items-center hover:from-blue-700 hover:to-purple-700 transition"
          >
            <span className="text-lg">API Endpoints</span>
            {openSections.api ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
          </button>
          {openSections.api && (
            <div className="p-6 bg-white">
              <div className="space-y-4">
                <div className="bg-white p-4 border rounded-lg">
                  <h3 className="font-bold text-blue-600 mb-3">Authentication</h3>
                  <div className="text-sm space-y-2">
                    <div>POST /api/auth/register - Register user</div>
                    <div>POST /api/auth/login - Login and get JWT</div>
                    <div>POST /api/auth/verify-email - Verify email</div>
                  </div>
                </div>

                <div className="bg-white p-4 border rounded-lg">
                  <h3 className="font-bold text-green-600 mb-3">Products</h3>
                  <div className="text-sm space-y-2">
                    <div>GET /api/products - Get all products</div>
                    <div>POST /api/products - Create listing</div>
                    <div>PUT /api/products/:id - Update product</div>
                    <div>DELETE /api/products/:id - Delete product</div>
                  </div>
                </div>

                <div className="bg-white p-4 border rounded-lg">
                  <h3 className="font-bold text-purple-600 mb-3">Likes</h3>
                  <div className="text-sm space-y-2">
                    <div>POST /api/likes/:productId - Like product</div>
                    <div>GET /api/likes/my-likes - Get liked products</div>
                  </div>
                </div>

                <div className="bg-white p-4 border rounded-lg">
                  <h3 className="font-bold text-orange-600 mb-3">Chat</h3>
                  <div className="text-sm space-y-2">
                    <div>GET /api/chat/conversations - Get all chats</div>
                    <div>WS /ws/chat - WebSocket for real-time messages</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="mb-4 border border-gray-300 rounded-lg overflow-hidden">
          <button
            onClick={() => toggleSection('ai')}
            className="w-full px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold text-left flex justify-between items-center hover:from-blue-700 hover:to-purple-700 transition"
          >
            <span className="text-lg">AI Model Integration</span>
            {openSections.ai ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
          </button>
          {openSections.ai && (
            <div className="p-6 bg-white">
              <div className="space-y-4">
                <div className="bg-purple-50 p-4 rounded-lg border-l-4 border-purple-600">
                  <h3 className="font-bold text-purple-900 mb-2">Price Recommendation Model</h3>
                  <p className="text-sm text-gray-700 mb-3">
                    Machine learning model that suggests optimal selling prices based on product details.
                  </p>
                  
                  <div className="bg-white p-3 rounded mb-3">
                    <h4 className="font-semibold text-gray-800 mb-2">Input Features:</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>Product category (Books, Electronics, etc)</li>
                      <li>Original price (MRP)</li>
                      <li>Age of product (in months)</li>
                      <li>Condition (New, Good, Fair, Poor)</li>
                    </ul>
                  </div>

                  <div className="bg-white p-3 rounded mb-3">
                    <h4 className="font-semibold text-gray-800 mb-2">Output:</h4>
                    <p className="text-sm text-gray-600">Recommended selling price in rupees</p>
                  </div>

                  <div className="bg-white p-3 rounded">
                    <h4 className="font-semibold text-gray-800 mb-2">Technology:</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>Python with scikit-learn</li>
                      <li>Random Forest Regressor</li>
                      <li>Flask API for serving predictions</li>
                      <li>Runs on port 5000</li>
                    </ul>
                  </div>
                </div>

                <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-600">
                  <h3 className="font-bold text-green-900 mb-2">Integration Flow:</h3>
                  <ol className="text-sm text-gray-700 space-y-2">
                    <li>1. Seller creates product listing in React app</li>
                    <li>2. React sends data to Spring Boot backend</li>
                    <li>3. Spring Boot calls Flask API with product details</li>
                    <li>4. Flask API runs ML model and returns predicted price</li>
                    <li>5. Spring Boot stores suggested price in database</li>
                    <li>6. React displays AI suggestion to seller</li>
                  </ol>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="mb-4 border border-gray-300 rounded-lg overflow-hidden">
          <button
            onClick={() => toggleSection('deployment')}
            className="w-full px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold text-left flex justify-between items-center hover:from-blue-700 hover:to-purple-700 transition"
          >
            <span className="text-lg">Deployment Strategy</span>
            {openSections.deployment ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
          </button>
          {openSections.deployment && (
            <div className="p-6 bg-white">
              <div className="space-y-4">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h3 className="font-bold text-blue-900 mb-2">Recommended Platforms:</h3>
                  <ul className="text-sm text-gray-700 space-y-2">
                    <li><strong>Frontend (React):</strong> Vercel or Netlify (free tier)</li>
                    <li><strong>Backend (Spring Boot):</strong> Render or Railway (free tier)</li>
                    <li><strong>Database (PostgreSQL):</strong> Neon or Supabase (free tier)</li>
                    <li><strong>AI Model (Flask):</strong> Render or PythonAnywhere</li>
                    <li><strong>Image Storage:</strong> Cloudinary (free tier)</li>
                  </ul>
                </div>

                <div className="bg-green-50 p-4 rounded-lg">
                  <h3 className="font-bold text-green-900 mb-2">Environment Variables:</h3>
                  <div className="text-sm text-gray-700 space-y-1">
                    <div>DATABASE_URL - PostgreSQL connection string</div>
                    <div>JWT_SECRET - For authentication</div>
                    <div>CLOUDINARY_URL - Image storage</div>
                    <div>OPENAI_API_KEY - For chatbot</div>
                    <div>FLASK_API_URL - ML model endpoint</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="mt-8 p-6 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg text-white text-center">
          <h2 className="text-2xl font-bold mb-2">Architecture Complete!</h2>
          <p className="text-sm">This document covers all aspects of your student marketplace system.</p>
          <p className="text-xs mt-2 opacity-80">Click any section above to expand and view details</p>
        </div>
      </div>
    </div>
  );
}