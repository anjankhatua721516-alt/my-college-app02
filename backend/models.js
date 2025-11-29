const mongoose = require('mongoose');

// 1. Faculty Schema
const facultySchema = new mongoose.Schema({
  name: String,
  designation: String,
  qualification: String,
  specialization: String,
  email: String,
  image: String
});

// 2. Placement Schema
const placementSchema = new mongoose.Schema({
  studentName: String,
  batch: String,
  company: String,
  role: String,
  packageLPA: Number,
  year: Number
});

// 3. Notice Schema
const noticeSchema = new mongoose.Schema({
  title: String,
  date: String,
  isPinned: Boolean,
  category: String,
  link: String
});

// 4. Gallery Schema
const gallerySchema = new mongoose.Schema({
  images: [String], // Array of image URLs
  caption: String,
  category: String
});

// 5. Resource Schema
const resourceSchema = new mongoose.Schema({
  title: String,
  type: String,
  downloadUrl: String
});

// 6. Syllabus Schema
const syllabusSchema = new mongoose.Schema({
  semester: String,
  title: String,
  downloadUrl: String
});

// 7. Message Schema (Contact Form)
const messageSchema = new mongoose.Schema({
  name: String,
  email: String,
  subject: String,
  message: String,
  date: String,
  location: Object // Store lat/lng/address
});

// 8. Site Config Schema (Logo, Socials)
const siteConfigSchema = new mongoose.Schema({
  logoText: { type: String, default: "MEDINIPUR.BCA" },
  logoImage: String,
  twitterUrl: String,
  linkedinUrl: String,
  facebookUrl: String,
  contactPhone: { type: String, default: "+91 3222 275 847" },
  contactEmail: { type: String, default: "bca@medinipur.ac.in" }
});

// 9. Hero & Stats Schema (Home Page)
const heroSchema = new mongoose.Schema({
  heroUI: {
    sticker1: String,
    sticker2: String,
    title1: String,
    title2: String,
    codeTag: String,
    subtitle: String
  },
  homeStats: {
    placementRate: String,
    facultyCount: String,
    labTitle: String,
    labDesc: String,
    resourceTitle: String,
    resourceDesc: String
  }
});

module.exports = {
  Faculty: mongoose.model('Faculty', facultySchema),
  Placement: mongoose.model('Placement', placementSchema),
  Notice: mongoose.model('Notice', noticeSchema),
  Gallery: mongoose.model('Gallery', gallerySchema),
  Resource: mongoose.model('Resource', resourceSchema),
  Syllabus: mongoose.model('Syllabus', syllabusSchema),
  Message: mongoose.model('Message', messageSchema),
  SiteConfig: mongoose.model('SiteConfig', siteConfigSchema),
  Hero: mongoose.model('Hero', heroSchema)
};