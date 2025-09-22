import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast, Bounce } from "react-toastify";
import {
  Edit,
  Trash,
  Eye,
  EyeOff,
  Save,
  Copy,
  User,
  Lock,
  Shield,
  Plus,
  Globe,
} from "lucide-react";
import { v4 as uuidv4 } from "uuid";

// CopyButton component
const CopyButton = ({ textToCopy, className }) => {
  const copyText = () => {
    navigator.clipboard.writeText(textToCopy);
    toast.success("Copied to clipboard!", {
      position: "top-right",
      autoClose: 2000,
      theme: "dark",
      transition: Bounce,
    });
  };

  return (
    <Copy
      className={`${className} hover:text-emerald-500 transition-colors cursor-pointer`}
      onClick={copyText}
      size={16}
    />
  );
};

const Manager = ({ user }) => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ site: "", username: "", password: "" });
  const [passwordArray, setPasswordArray] = useState([]);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    const savedPasswords = localStorage.getItem("password");
    if (savedPasswords) setPasswordArray(JSON.parse(savedPasswords));
  }, []);

  const togglePasswordVisibility = () => setShowPassword(!showPassword);

  const savePassword = () => {
    if (!user) {
      toast.error("You must be logged in to save a password!", {
        position: "top-right",
        autoClose: 3000,
        theme: "dark",
        transition: Bounce,
      });
      navigate("/login");
      return;
    }

    if (!form.site.trim() || !form.username.trim() || !form.password.trim()) {
      toast.error("Please fill in all fields", {
        position: "top-right",
        autoClose: 3000,
        theme: "dark",
        transition: Bounce,
      });
      return;
    }

    const newPassword = { ...form, id: isEditing ? form.id : uuidv4() };
    
    let updatedArray;
    if (isEditing) {
      // Update existing password
      updatedArray = passwordArray.map(item => 
        item.id === form.id ? newPassword : item
      );
      toast.success("Password updated successfully!", {
        position: "top-right",
        autoClose: 3000,
        theme: "dark",
        transition: Bounce,
      });
    } else {
      // Add new password
      updatedArray = [...passwordArray, newPassword];
      toast.success("Password saved successfully!", {
        position: "top-right",
        autoClose: 3000,
        theme: "dark",
        transition: Bounce,
      });
    }

    setPasswordArray(updatedArray);
    localStorage.setItem("password", JSON.stringify(updatedArray));
    setForm({ site: "", username: "", password: "" });
    setIsEditing(false);
  };

  const deletePassword = (id) => {
    if (!window.confirm("Are you sure you want to delete this password?")) return;
    const newPasswords = passwordArray.filter((item) => item.id !== id);
    setPasswordArray(newPasswords);
    localStorage.setItem("password", JSON.stringify(newPasswords));
    toast.success("Password deleted successfully!", {
      position: "top-right",
      autoClose: 3000,
      theme: "dark",
      transition: Bounce,
    });
  };

  const editPassword = (id) => {
    const selected = passwordArray.find((i) => i.id === id);
    setForm(selected);
    setIsEditing(true);
    // Removing “Editing…” toast as requested
  };

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <div className="min-h-screen relative bg-slate-900 text-slate-100">
      <div className="relative z-10 container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl mb-6 shadow-lg bg-gradient-to-r from-emerald-500 to-emerald-600">
            <Shield className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-slate-100 via-slate-300 to-emerald-400">
            <span className="text-emerald-500">&lt;</span>pass
            <span className="text-emerald-500">OP/&gt;</span>
          </h1>
          <p className="text-slate-400">Your secure password vault</p>
        </div>

        {/* Add Password Form */}
        <div className="rounded-2xl shadow-xl border p-8 mb-8 bg-slate-800/80 border-slate-700/50">
          <h2 className="text-2xl font-semibold mb-6 flex items-center gap-3 text-slate-100">
            <Plus className="w-6 h-6 text-emerald-500" />
            {isEditing ? "Edit Password" : "Add New Password"}
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Website */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-slate-300">
                <Globe className="w-4 h-4" />
                Website URL
              </label>
              <input
                type="text"
                name="site"
                value={form.site}
                onChange={handleChange}
                placeholder="https://example.com"
                className="w-full pl-3 pr-3 py-3 rounded-xl border focus:ring-2 focus:ring-emerald-500 transition-all bg-slate-900/50 border-slate-600 text-slate-100"
                required
              />
            </div>

            {/* Username */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-slate-300">
                <User className="w-4 h-4" />
                Username
              </label>
              <input
                type="text"
                name="username"
                value={form.username}
                onChange={handleChange}
                placeholder="Enter username"
                className="w-full pl-3 pr-3 py-3 rounded-xl border focus:ring-2 focus:ring-emerald-500 transition-all bg-slate-900/50 border-slate-600 text-slate-100"
                required
              />
            </div>

            {/* Password */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-slate-300">
                <Lock className="w-4 h-4" />
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Enter password"
                  className="w-full pl-3 pr-10 py-3 rounded-xl border focus:ring-2 focus:ring-emerald-500 transition-all bg-slate-900/50 border-slate-600 text-slate-100"
                  required
                />
                <button
                  type="button"
                  onClick={togglePasswordVisibility}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-300 hover:text-slate-100 transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>
          </div>

          <div className="mt-6 flex justify-center">
            <button
              onClick={savePassword}
              className="group flex items-center gap-3 px-8 py-3 rounded-xl font-semibold shadow-lg transition-all duration-300 transform hover:-translate-y-0.5
                        bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white"
            >
              <Save className="w-5 h-5 group-hover:scale-110 transition-transform" />
              {isEditing ? "Update Password" : "Save Password"}
            </button>
          </div>
        </div>

        {/* Passwords List */}
        <div className="rounded-2xl shadow-xl border p-4 md:p-8 bg-slate-800/80 border-slate-700/50">
          <div className="text-center mb-6">
            <h2 className="text-xl md:text-2xl font-bold flex items-center justify-center gap-2 md:gap-3 text-slate-100">
              <Shield className="w-5 h-5 md:w-6 md:h-6 text-emerald-500" />
              Your Passwords ({passwordArray.length})
            </h2>
          </div>

          {passwordArray.length === 0 ? (
            <div className="text-center py-8 md:py-12">
              <div className="inline-flex items-center justify-center w-12 h-12 md:w-16 md:h-16 rounded-full mb-3 md:mb-4 bg-slate-700">
                <Lock className="w-5 h-5 md:w-8 md:h-8 text-slate-400" />
              </div>
              <p className="text-slate-400 text-sm md:text-base">
                No passwords saved yet
              </p>
              <p className="text-slate-500 text-xs md:text-sm mt-1">
                Add your first password above to get started
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto rounded-lg">
              {/* Desktop Table */}
              <table className="w-full border-collapse hidden md:table">
                <thead className="bg-slate-700 text-slate-200">
                  <tr>
                    <th className="py-3 px-4 md:py-4 md:px-6 text-left font-semibold">
                      Website
                    </th>
                    <th className="py-3 px-4 md:py-4 md:px-6 text-left font-semibold">
                      Username
                    </th>
                    <th className="py-3 px-4 md:py-4 md:px-6 text-left font-semibold">
                      Password
                    </th>
                    <th className="py-3 px-4 md:py-4 md:px-6 text-center font-semibold">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-600">
                  {passwordArray.map((item) => (
                    <tr
                      key={item.id}
                      className="hover:bg-slate-700 transition-colors"
                    >
                      <td className="py-3 px-4 md:py-4 md:px-6">
                        <a
                          href={item.site}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium truncate block max-w-[200px] text-emerald-400 hover:underline"
                        >
                          {item.site}
                        </a>
                      </td>
                      <td className="py-3 px-4 md:py-4 md:px-6 font-medium text-slate-100">
                        <div className="flex items-center gap-2">
                          {item.username}
                          <CopyButton textToCopy={item.username} />
                        </div>
                      </td>
                      <td className="py-3 px-4 md:py-4 md:px-6 font-mono text-slate-100">
                        <div className="flex items-center gap-2">
                          {showPassword
                            ? item.password
                            : "•".repeat(item.password.length)}
                          <CopyButton textToCopy={item.password} />
                        </div>
                      </td>
                      <td className="py-3 px-4 md:py-4 md:px-6">
                        <div className="flex items-center justify-center gap-2 md:gap-3">
                          <button
                            onClick={() => editPassword(item.id)}
                            className="p-1.5 md:p-2 rounded-lg bg-emerald-700 text-emerald-300 hover:bg-emerald-600 transition-colors"
                            title="Edit"
                          >
                            <Edit size={16} className="md:size-[18px]" />
                          </button>
                          <button
                            onClick={() => deletePassword(item.id)}
                            className="p-1.5 md:p-2 rounded-lg bg-red-700 text-red-300 hover:bg-red-600 transition-colors"
                            title="Delete"
                          >
                            <Trash size={16} className="md:size-[18px]" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Mobile Cards */}
              <div className="md:hidden space-y-3">
                {passwordArray.map((item) => (
                  <div
                    key={item.id}
                    className="bg-slate-700/50 rounded-lg p-4 border border-slate-600"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <a
                        href={item.site}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-emerald-400 hover:underline truncate max-w-[70%]"
                      >
                        {item.site}
                      </a>
                      <div className="flex gap-2">
                        <button
                          onClick={() => editPassword(item.id)}
                          className="p-1.5 rounded-lg bg-emerald-700 text-emerald-300 hover:bg-emerald-600 transition-colors"
                          title="Edit"
                        >
                          <Edit size={16} />
                        </button>
                        <button
                          onClick={() => deletePassword(item.id)}
                          className="p-1.5 rounded-lg bg-red-700 text-red-300 hover:bg-red-600 transition-colors"
                          title="Delete"
                        >
                          <Trash size={16} />
                        </button>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-slate-400 text-sm">
                          Username:
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-slate-100 truncate max-w-[120px]">
                            {item.username}
                          </span>
                          <CopyButton textToCopy={item.username} />
                        </div>
                      </div>

                      <div className="flex justify-between items-center">
                        <span className="text-slate-400 text-sm">
                          Password:
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-slate-100">
                            {showPassword
                              ? item.password
                              : "•".repeat(item.password.length)}
                          </span>
                          <CopyButton textToCopy={item.password} />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Manager;
