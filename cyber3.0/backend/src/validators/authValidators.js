'use strict';
const { body } = require('express-validator');

const registerRules = [
  body('full_name').trim().isLength({ min: 2, max: 200 }).withMessage('Full name must be 2-200 characters.'),
  body('email').isEmail().normalizeEmail().withMessage('Valid email required.'),
  body('password')
    .isLength({ min: 10 })
    .withMessage('Password must be at least 10 characters.')
    .matches(/[A-Z]/).withMessage('Password must contain an uppercase letter.')
    .matches(/[a-z]/).withMessage('Password must contain a lowercase letter.')
    .matches(/[0-9]/).withMessage('Password must contain a digit.')
    .matches(/[^A-Za-z0-9]/).withMessage('Password must contain a special character.'),
  body('organization').optional().trim().isLength({ max: 200 }),
];

const loginRules = [
  body('email').isEmail().normalizeEmail().withMessage('Valid email required.'),
  body('password').notEmpty().withMessage('Password is required.'),
];

const changePasswordRules = [
  body('current_password').notEmpty(),
  body('new_password')
    .isLength({ min: 10 })
    .matches(/[A-Z]/).matches(/[a-z]/).matches(/[0-9]/).matches(/[^A-Za-z0-9]/),
];

module.exports = { registerRules, loginRules, changePasswordRules };
