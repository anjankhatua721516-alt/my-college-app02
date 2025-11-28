const express = require('express');
const router = express.Router();
const { 
  Faculty, Placement, Notice, Gallery, Resource, Syllabus, Message, SiteConfig, Hero 
} = require('./models');

// --- Helper function for CRUD operations ---
const createCrud = (Model) => {
  // GET All
  router.get(`/${Model.modelName.toLowerCase()}`, async (req, res) => {
    try {
      const data = await Model.find();
      res.json(data);
    } catch (err) { res.status(500).json({error: err.message}); }
  });

  // POST (Add New)
  router.post(`/${Model.modelName.toLowerCase()}`, async (req, res) => {
    try {
      const newItem = new Model(req.body);
      const savedItem = await newItem.save();
      res.json(savedItem);
    } catch (err) { res.status(500).json({error: err.message}); }
  });

  // DELETE
  router.delete(`/${Model.modelName.toLowerCase()}/:id`, async (req, res) => {
    try {
      await Model.findByIdAndDelete(req.params.id);
      res.json({ success: true });
    } catch (err) { res.status(500).json({error: err.message}); }
  });
  
  // UPDATE
  router.put(`/${Model.modelName.toLowerCase()}/:id`, async (req, res) => {
    try {
      const updated = await Model.findByIdAndUpdate(req.params.id, req.body, { new: true });
      res.json(updated);
    } catch (err) { res.status(500).json({error: err.message}); }
  });
};

// Generate CRUD routes for simple collections
createCrud(Faculty);
createCrud(Placement);
createCrud(Notice);
createCrud(Gallery);
createCrud(Resource);
createCrud(Syllabus);
createCrud(Message);

// --- Special Handling for Singletons (SiteConfig & Hero) ---

// Get Site Config (Create default if not exists)
router.get('/siteconfig', async (req, res) => {
  let config = await SiteConfig.findOne();
  if (!config) {
    config = await SiteConfig.create({ logoText: "MEDINIPUR.BCA" });
  }
  res.json(config);
});

// Update Site Config
router.post('/siteconfig', async (req, res) => {
  // We use findOneAndUpdate with upsert to handle singleton
  const config = await SiteConfig.findOneAndUpdate({}, req.body, { new: true, upsert: true });
  res.json(config);
});

// Get Hero Data
router.get('/hero', async (req, res) => {
  let hero = await Hero.findOne();
  if (!hero) {
    hero = await Hero.create({ 
      heroUI: { title1: "Speak", title2: "Loud" }, 
      homeStats: { placementRate: "92%" } 
    });
  }
  res.json(hero);
});

// Update Hero Data
router.post('/hero', async (req, res) => {
  const hero = await Hero.findOneAndUpdate({}, req.body, { new: true, upsert: true });
  res.json(hero);
});

module.exports = router;