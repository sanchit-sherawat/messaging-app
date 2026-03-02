import React, { useState } from "react";
import { UserPlus, Search, Users, MessageCircle, Settings, Menu, X, Filter,Plus } from "lucide-react";

// Mock AddContact component for demonstration
const AddContact = ({ onAdded, onClose }) => (
  <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
    <div className="bg-white rounded-3xl p-6 w-full max-w-md shadow-2xl transform animate-in zoom-in-95 duration-200">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-900">Add New Contact</h3>
        <button
          onClick={onClose}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          <X className="w-5 h-5 text-gray-500" />
        </button>
      </div>
      <div className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Name</label>
          <input
            type="text"
            placeholder="Enter contact name"
            className="w-full p-4 border border-gray-200 rounded-2xl focus:outline-none focus:border-green-500 focus:ring-4 focus:ring-green-100 transition-all"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Phone Number</label>
          <input
            type="tel"
            placeholder="+1 (555) 123-4567"
            className="w-full p-4 border border-gray-200 rounded-2xl focus:outline-none focus:border-green-500 focus:ring-4 focus:ring-green-100 transition-all"
          />
        </div>
        <div className="flex space-x-3 pt-4">
          <button
            onClick={onClose}
            className="flex-1 p-4 border border-gray-200 text-gray-700 rounded-2xl hover:bg-gray-50 transition-all font-medium"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              onAdded();
              onClose();
            }}
            className="flex-1 bg-gradient-to-r from-green-500 to-green-600 text-white p-4 rounded-2xl hover:from-green-600 hover:to-green-700 transition-all font-medium shadow-lg hover:shadow-xl"
          >
            Add Contact
          </button>
        </div>
      </div>
    </div>
  </div>
);




const ContactList = ({ contacts = [], onSelectContact, selectedContact, onRefresh }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddContact, setShowAddContact] = useState(false);
  const [activeFilter, setActiveFilter] = useState("all");
  const [onNewChat, setOnNewChat] = useState(false);

  // Mock contacts for demonstration
  const mockContacts = contacts.length === 0 ? [
    { ID: 1, name: "Alice Johnson", phone: "+1 (555) 123-4567", lastSeen: "2 mins ago", status: "online", unread: 3 },
    { ID: 2, name: "Bob Smith", phone: "+1 (555) 987-6543", lastSeen: "1 hour ago", status: "offline", unread: 0 },
    { ID: 3, name: "Carol Williams", phone: "+1 (555) 456-7890", lastSeen: "5 mins ago", status: "online", unread: 1 },
    { ID: 4, name: "David Brown", phone: "+1 (555) 321-0987", lastSeen: "Yesterday", status: "offline", unread: 0 },
    { ID: 5, name: "Emma Davis", phone: "+1 (555) 654-3210", lastSeen: "Just now", status: "online", unread: 5 },
  ] : contacts;

  const filteredContacts = mockContacts.filter(contact => {
    const matchesSearch = contact.Name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         contact.Phone?.includes(searchTerm);

    if (activeFilter === "unread") return matchesSearch && contact.unread > 0;
    if (activeFilter === "online") return matchesSearch && contact.status === "online";
    return matchesSearch;
  });

  const getInitials = (name, phone) => {
    if (name && name.length >= 2) {
      const words = name.split(' ');
      if (words.length >= 2) {
        return (words[0][0] + words[1][0]).toUpperCase();
      }
      return name.substring(0, 2).toUpperCase();
    }
    return phone ? phone.substring(0, 2) : "??";
  };

  const getAvatarColor = (id) => {
    const colors = [
      "from-blue-400 to-blue-600",
      "from-purple-400 to-purple-600", 
      "from-pink-400 to-pink-600",
      "from-red-400 to-red-600",
      "from-orange-400 to-orange-600",
      "from-yellow-400 to-yellow-600",
      "from-green-400 to-green-600",
      "from-teal-400 to-teal-600",
      "from-cyan-400 to-cyan-600",
      "from-indigo-400 to-indigo-600"
    ];
    return colors[id % colors.length];
  };

  return (
    <div className="w-80 bg-white border-r border-gray-200/80 flex flex-col h-full shadow-sm">
      {/* Enhanced Header */}
      <div className="p-6 bg-gradient-to-r from-green-600 via-green-500 to-emerald-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
        <div className="relative">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-2xl font-bold tracking-tight">WhatsApp</h2>
              <p className="text-green-100 text-sm font-medium">{mockContacts.length} contacts</p>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setShowAddContact(true)}
                className="p-3 hover:bg-white/20 rounded-full transition-all duration-200 hover:scale-110"
                title="Add new contact"
              >
                <UserPlus className="w-5 h-5" />
              </button>
              <button
                onClick={onNewChat}
                className="p-3 hover:bg-white/20 rounded-full transition-all duration-200 hover:scale-110"
                title="Start new chat"
              >
                <Plus className="w-5 h-5" />
              </button>
              <button className="p-3 hover:bg-white/20 rounded-full transition-all duration-200">
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Search with Filters */}
      <div className="p-4 bg-gray-50/80 border-b border-gray-200/80">
        <div className="space-y-3">
          <div className="relative">
            <Search className="absolute left-4 top-4 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search contacts..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:border-green-500 focus:ring-4 focus:ring-green-100 transition-all placeholder:text-gray-400 text-sm"
            />
          </div>
          
          {/* Filter Pills */}
          <div className="flex space-x-2">
            <button
              onClick={() => setActiveFilter("all")}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                activeFilter === "all" 
                  ? "bg-green-500 text-white shadow-sm" 
                  : "bg-gray-200 text-gray-600 hover:bg-gray-300"
              }`}
            >
              All
            </button>
            <button
              onClick={() => setActiveFilter("unread")}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                activeFilter === "unread" 
                  ? "bg-green-500 text-white shadow-sm" 
                  : "bg-gray-200 text-gray-600 hover:bg-gray-300"
              }`}
            >
              Unread
            </button>
            <button
              onClick={() => setActiveFilter("online")}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                activeFilter === "online" 
                  ? "bg-green-500 text-white shadow-sm" 
                  : "bg-gray-200 text-gray-600 hover:bg-gray-300"
              }`}
            >
              Online
            </button>
          </div>
        </div>
      </div>

      {/* Enhanced Contacts List */}
      <div className="flex-1 overflow-y-auto">
        {filteredContacts.length === 0 ? (
          <div className="p-8 text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-700 mb-2">No contacts found</h3>
            <p className="text-gray-500 text-sm mb-4 leading-relaxed">
              {searchTerm ? "Try a different search term" : "Start building your contact list"}
            </p>
            <button
              onClick={() => setShowAddContact(true)}
              className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-2xl hover:from-green-600 hover:to-green-700 transition-all font-medium shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              <UserPlus className="w-4 h-4 mr-2" />
              Add your first contact
            </button>
          </div>
        ) : (
          <div className="divide-y divide-gray-100/80">
            {filteredContacts.map((contact, index) => (
              <div
                key={contact.ID}
                onClick={() => onSelectContact(contact)}
                className={`p-4 cursor-pointer hover:bg-gray-50/80 transition-all duration-200 relative group ${
                  selectedContact?.ID === contact.ID 
                    ? 'bg-green-50/80 border-l-4 border-l-green-500 shadow-sm' 
                    : ''
                }`}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex items-center space-x-4">
                  {/* Enhanced Avatar */}
                  <div className="relative">
                    <div className={`w-14 h-14 bg-gradient-to-br ${getAvatarColor(contact.ID)} rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg ring-2 ring-white`}>
                      {getInitials(contact.Name, contact.Phone)}
                    </div>
                    {contact.status === "online" && (
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full shadow-sm"></div>
                    )}
                    {contact.unread > 0 && (
                      <div className="absolute -top-1 -right-1 w-6 h-6 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center shadow-lg">
                        {contact.unread > 9 ? '9+' : contact.unread}
                      </div>
                    )}
                  </div>

                  {/* Contact Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className={`font-semibold truncate ${
                        contact.unread > 0 ? 'text-gray-900' : 'text-gray-800'
                      }`}>
                        {contact.Name}
                      </h3>
                      <span className="text-xs text-gray-400 ml-2 whitespace-nowrap">
                        {contact.lastSeen}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-gray-500 truncate">
                      </p>
                      {contact.status === "online" && (
                        <div className="flex items-center">
                          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Hover Action */}
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-2 hover:bg-gray-200 rounded-full transition-colors">
                      <MessageCircle className="w-4 h-4 text-gray-500" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Enhanced Footer */}
      <div className="p-4 border-t border-gray-200/80 bg-gray-50/50">
        <div className="flex items-center justify-between text-sm text-gray-500">
          <span className="flex items-center">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
            Connected
          </span>
          <button 
            onClick={onRefresh}
            className="text-green-600 hover:text-green-700 font-medium transition-colors"
          >
            Refresh
          </button>
        </div>
      </div>

      {/* Add Contact Modal */}
      {showAddContact && (
        <AddContact
          onAdded={onRefresh}
          onClose={() => setShowAddContact(false)}
        />
      )}
    </div>
  );
};

export default ContactList;




// Write a Go function that efficiently merges two sorted slices of integers into a single sorted slice, preserving duplicates.


// RAH001
// 56m ago
// Write a Go function that efficiently merges two sorted slices of integers into a single sorted slice, preserving duplicates.

// RAH001
// 21m ago
// Write a function in your preferred language that, given an array of integers, returns the length of the longest contiguous subarray with a sum equal to zero.

// Input: [15, -2, 2, -8, 1, 7, 10, 23]

// Let’s calculate subarray sums:
// [15, -2, 2, -8, 1, 7, 10, 23] → total sum not 0
// Subarray [15, -2, 2, -8] → 15 - 2 + 2 - 8 = 7 (not 0)
// Subarray [-2, 2, -8, 1, 7] → -2 + 2 - 8 + 1 + 7 = 0
// → length = 5