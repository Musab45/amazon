const express = require('express');
const router = express.Router();
const {
  verifyAdmin,
  getAllUsers,
  makeAdmin,
  removeAdmin,
  deleteUser
} = require('../controllers/adminController');

// All admin routes require verification
router.use(verifyAdmin);

router.get('/users', getAllUsers);
router.put('/users/:id/make-admin', makeAdmin);
router.put('/users/:id/remove-admin', removeAdmin);
router.delete('/users/:id', deleteUser);

module.exports = router;
