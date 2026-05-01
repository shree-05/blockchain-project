import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { athleteAPI } from '../services/api';

const CreateToken = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    walletAddress: '',
    sport: '',
    bio: '',
    tokenSymbol: '',
    tokenPrice: '',
    image: null
  });

  const sports = [
    'Basketball','Football','Soccer','Tennis','Golf','Baseball',
    'Swimming','Track & Field','Boxing','MMA','Cricket','Rugby',
    'Hockey','Volleyball','Other'
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({ ...prev, image: file }));
    }
  };

  const generateTokenSymbol = (name) => {
    if (!name) return '';
    const words = name.split(' ');
    let symbol = words.length >= 2
      ? words.slice(0, 2).map(w => w[0]).join('').toUpperCase()
      : name.slice(0, 3).toUpperCase();
    return symbol.slice(0, 4);
  };

  const handleNameChange = (e) => {
    const name = e.target.value;
    setFormData(prev => ({
      ...prev,
      name,
      tokenSymbol: generateTokenSymbol(name)
    }));
  };

  const validateForm = () => {
    const errors = [];

    if (!formData.name.trim()) errors.push('Name is required');
    if (!formData.email.trim()) errors.push('Email is required');
    if (!formData.walletAddress.trim()) errors.push('Wallet address is required');
    if (!/^0x[a-fA-F0-9]{40}$/.test(formData.walletAddress)) {
      errors.push('Invalid wallet address format');
    }
    if (!formData.sport) errors.push('Sport is required');
    if (!formData.bio.trim()) errors.push('Bio is required (min 10 chars)');
    if (!formData.tokenSymbol.trim()) errors.push('Token symbol is required');
    if (!formData.tokenPrice || parseFloat(formData.tokenPrice) <= 0) {
      errors.push('Token price must be greater than 0');
    }

    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const errors = validateForm();
    if (errors.length > 0) {
      setError(errors.join(', '));
      return;
    }

    try {
      setLoading(true);
      setError(null);

      // ✅ FIX: FormData
      const formDataToSend = new FormData();

      formDataToSend.append('name', formData.name.trim());
      formDataToSend.append('email', formData.email.trim());
      formDataToSend.append('walletAddress', formData.walletAddress.trim());
      formDataToSend.append('sport', formData.sport);
      formDataToSend.append('bio', formData.bio.trim());
      formDataToSend.append('tokenSymbol', formData.tokenSymbol.trim().toUpperCase());
      formDataToSend.append('tokenPrice', formData.tokenPrice);

      if (formData.image) {
        formDataToSend.append('image', formData.image);
      }

      const response = await athleteAPI.register(formDataToSend);

      if (response.data.success) {
        setSuccess(true);
        setTimeout(() => navigate('/athletes'), 3000);
      } else {
        setError(response.data.message || 'Registration failed');
      }

    } catch (err) {
      console.error('Registration error:', err);
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h2 className="text-2xl font-bold text-green-600">
          Token Created Successfully!
        </h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-3xl mx-auto bg-white p-6 rounded-lg shadow">

        {error && (
          <div className="bg-red-100 text-red-700 p-3 mb-4 rounded">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">

          <input name="name" value={formData.name} onChange={handleNameChange} placeholder="Name" className="input" />
          <input name="email" value={formData.email} onChange={handleChange} placeholder="Email" className="input" />
          <input name="walletAddress" value={formData.walletAddress} onChange={handleChange} placeholder="Wallet Address" className="input" />

          <select name="sport" value={formData.sport} onChange={handleChange} className="input">
            <option value="">Select Sport</option>
            {sports.map(s => <option key={s}>{s}</option>)}
          </select>

          <textarea name="bio" value={formData.bio} onChange={handleChange} placeholder="Bio" className="input" />

          <input name="tokenSymbol" value={formData.tokenSymbol} onChange={handleChange} placeholder="Token Symbol" className="input" />
          <input type="number" name="tokenPrice" value={formData.tokenPrice} onChange={handleChange} placeholder="Token Price" className="input" />

          <input type="file" onChange={handleImageChange} />

          <button type="submit" disabled={loading} className="btn btn-primary">
            {loading ? 'Creating...' : 'Create Token'}
          </button>

        </form>
      </div>
    </div>
  );
};

export default CreateToken;