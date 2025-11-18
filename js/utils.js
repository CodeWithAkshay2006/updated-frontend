// API Configuration
// Use deployed backend on Render
const API_URL = 'https://luxe-backend-ssjm.onrender.com/api';

// Test API connection
const testAPIConnection = async () => {
  try {
    const response = await fetch('https://luxe-backend-ssjm.onrender.com');
    const data = await response.json();
    console.log('✅ Backend connected:', data.message);
    return true;
  } catch (error) {
    console.error('❌ Backend connection failed:', error);
    console.error('Please ensure backend is accessible at https://luxe-backend-ssjm.onrender.com');
    return false;
  }
};

// Utility Functions
const API = {
  // Auth endpoints
  signup: async (userData) => {
    try {
      const response = await fetch(`${API_URL}/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(userData)
      });
      return response.json();
    } catch (error) {
      console.error('Signup error:', error);
      return { success: false, message: 'Network error. Please check your connection.' };
    }
  },

  login: async (credentials) => {
    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(credentials)
      });
      return response.json();
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, message: 'Network error. Please check your connection.' };
    }
  },

  logout: async () => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_URL}/auth/logout`, {
      method: 'GET',
      headers: { 
        'Authorization': `Bearer ${token}`
      },
      credentials: 'include'
    });
    return response.json();
  },

  getUser: async () => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_URL}/auth/user`, {
      headers: { 
        'Authorization': `Bearer ${token}`
      },
      credentials: 'include'
    });
    return response.json();
  },

  verifyEmail: async (userId, verificationCode) => {
    try {
      const response = await fetch(`${API_URL}/auth/verify-email`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ userId, verificationCode })
      });
      return response.json();
    } catch (error) {
      console.error('Verify email error:', error);
      return { success: false, message: 'Network error. Please check your connection.' };
    }
  },

  resendVerificationCode: async (userId) => {
    try {
      const response = await fetch(`${API_URL}/auth/resend-code`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ userId })
      });
      return response.json();
    } catch (error) {
      console.error('Resend code error:', error);
      return { success: false, message: 'Network error. Please check your connection.' };
    }
  },

  // Product endpoints
  getProducts: async (filters = {}) => {
    try {
      const queryString = new URLSearchParams(filters).toString();
      const response = await fetch(`${API_URL}/products${queryString ? '?' + queryString : ''}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return response.json();
    } catch (error) {
      console.error('Error fetching products:', error);
      return { success: false, message: 'Failed to fetch products. Please check your connection.' };
    }
  },

  getProduct: async (id) => {
    try {
      const response = await fetch(`${API_URL}/products/${id}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return response.json();
    } catch (error) {
      console.error('Error fetching product:', error);
      return { success: false, message: 'Failed to fetch product details.' };
    }
  },

  createProduct: async (productData) => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_URL}/products`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      credentials: 'include',
      body: JSON.stringify(productData)
    });
    return response.json();
  },

  updateProduct: async (id, productData) => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_URL}/products/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      credentials: 'include',
      body: JSON.stringify(productData)
    });
    return response.json();
  },

  deleteProduct: async (id) => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_URL}/products/${id}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`
      },
      credentials: 'include'
    });
    return response.json();
  },

  // Cart endpoints
  getCart: async () => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_URL}/cart`, {
      headers: {
        'Authorization': `Bearer ${token}`
      },
      credentials: 'include'
    });
    return response.json();
  },

  addToCart: async (productId, quantity = 1) => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_URL}/cart/add`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      credentials: 'include',
      body: JSON.stringify({ productId, quantity })
    });
    return response.json();
  },

  updateCartItem: async (productId, quantity) => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_URL}/cart/${productId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      credentials: 'include',
      body: JSON.stringify({ quantity })
    });
    return response.json();
  },

  removeFromCart: async (productId) => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_URL}/cart/${productId}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`
      },
      credentials: 'include'
    });
    return response.json();
  },

  // Order endpoints
  createOrder: async (orderData) => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_URL}/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      credentials: 'include',
      body: JSON.stringify(orderData)
    });
    return response.json();
  },

  getUserOrders: async () => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_URL}/orders/user`, {
      headers: {
        'Authorization': `Bearer ${token}`
      },
      credentials: 'include'
    });
    return response.json();
  },

  getAllOrders: async () => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_URL}/orders/admin/all`, {
      headers: {
        'Authorization': `Bearer ${token}`
      },
      credentials: 'include'
    });
    return response.json();
  },

  updateOrderStatus: async (orderId, status) => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_URL}/orders/${orderId}/status`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      credentials: 'include',
      body: JSON.stringify({ status })
    });
    return response.json();
  },

  getAllUsers: async () => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_URL}/orders/admin/users`, {
      headers: {
        'Authorization': `Bearer ${token}`
      },
      credentials: 'include'
    });
    return response.json();
  }
};

// Notification System
function showNotification(message, type = 'info') {
  const notification = document.createElement('div');
  notification.className = `notification ${type}`;
  notification.textContent = message;
  document.body.appendChild(notification);

  setTimeout(() => {
    notification.remove();
  }, 3000);
}

// Auth Helper Functions
function isLoggedIn() {
  const token = localStorage.getItem('token');
  const loginTime = localStorage.getItem('loginTime');
  
  // Check if token exists
  if (!token) return false;
  
  // Check if session has expired (24 hours = 86400000 ms)
  if (loginTime) {
    const sessionDuration = Date.now() - parseInt(loginTime);
    const maxSessionDuration = 24 * 60 * 60 * 1000; // 24 hours
    
    if (sessionDuration > maxSessionDuration) {
      // Session expired, clear auth data
      clearAuthData();
      return false;
    }
  }
  
  return true;
}

function getUser() {
  const user = localStorage.getItem('user');
  if (!user) return null;
  
  try {
    const parsedUser = JSON.parse(user);
    // Validate user object structure
    if (!parsedUser || typeof parsedUser !== 'object' || !parsedUser.email) {
      // Invalid user object, clear auth data
      clearAuthData();
      return null;
    }
    return parsedUser;
  } catch (error) {
    // Invalid JSON, clear auth data
    clearAuthData();
    return null;
  }
}

function saveAuthData(token, user) {
  localStorage.setItem('token', token);
  localStorage.setItem('user', JSON.stringify(user));
  // Save login timestamp for session management
  localStorage.setItem('loginTime', Date.now().toString());
}

function clearAuthData() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  localStorage.removeItem('loginTime');
}

function isAdmin() {
  const user = getUser();
  return user && user.isAdmin === true;
}

// Validate authentication token with backend
async function validateAuthToken() {
  try {
    const data = await API.getUser();
    if (!data.success) {
      // Token is invalid, clear auth data and redirect
      clearAuthData();
      showNotification('Session expired. Please login again.', 'error');
      setTimeout(() => {
        window.location.href = window.location.pathname.includes('/admin/') ? '../login.html' : 'login.html';
      }, 1500);
    }
  } catch (error) {
    console.error('Token validation error:', error);
  }
}

function checkAuth() {
  if (!isLoggedIn()) {
    clearAuthData();
    window.location.href = 'login.html';
    return false;
  }
  
  // Validate token with backend (async)
  validateAuthToken();
  
  return true;
}

function checkAdminAuth() {
  // First check local auth state
  if (!isLoggedIn() || !isAdmin()) {
    clearAuthData();
    showNotification('Admin access required', 'error');
    window.location.href = '../login.html';
    return false;
  }
  
  // Validate token with backend (async)
  validateAuthToken();
  
  return true;
}

// Update Navbar
function updateNavbar() {
  const navLinks = document.querySelector('.nav-links');
  if (!navLinks) return;

  const user = getUser();
  const authLinks = navLinks.querySelector('.auth-links');
  
  if (authLinks) {
    if (user) {
      authLinks.innerHTML = `
        <li><a href="profile.html">Profile</a></li>
        <li><a href="#" id="logoutBtn">Logout</a></li>
      `;
      
      document.getElementById('logoutBtn').addEventListener('click', async (e) => {
        e.preventDefault();
        
        try {
          await API.logout();
        } catch (error) {
          console.error('Logout API error:', error);
        }
        
        // Always clear local auth data
        clearAuthData();
        showNotification('Logged out successfully', 'success');
        
        // Redirect to home page
        setTimeout(() => {
          window.location.href = window.location.pathname.includes('/admin/') ? '../index.html' : 'index.html';
        }, 800);
      });
    } else {
      authLinks.innerHTML = `
        <li><a href="login.html">Login</a></li>
        <li><a href="signup.html">Signup</a></li>
      `;
    }
  }
}

// Update Cart Count
async function updateCartCount() {
  if (!isLoggedIn()) return;
  
  const cartCountEl = document.querySelector('.cart-count');
  if (!cartCountEl) return;

  try {
    const data = await API.getCart();
    if (data.success && data.cart && data.cart.items) {
      const count = data.cart.items.reduce((total, item) => total + item.quantity, 0);
      cartCountEl.textContent = count;
      cartCountEl.style.display = count > 0 ? 'flex' : 'none';
    }
  } catch (error) {
    console.error('Error updating cart count:', error);
  }
}

// Format Currency
function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(amount);
}

// Initialize common functionality
document.addEventListener('DOMContentLoaded', () => {
  // Test backend connection
  testAPIConnection();
  
  updateNavbar();
  updateCartCount();
  
  // Mobile menu toggle
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
  }
});
