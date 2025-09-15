// Middleware for input data validation
const validateDrugData = (req, res, next) => {
    const { name, dosage, card, pack, perDay } = req.body;
    const errors = [];

    // Validate name: length must be more than 5 characters
    if (!name || name.length <= 5) {
        errors.push('Drug name must be at least 6 characters long');
    }

    // Validate dosage: must follow format XX-morning, XX-afternoon, XX-night
    const dosagePattern = /^\d+-morning,\s*\d+-afternoon,\s*\d+-night$/;
    if (!dosage || !dosagePattern.test(dosage)) {
        errors.push('Dosage must follow format: XX-morning, XX-afternoon, XX-night (e.g., 1-morning, 2-afternoon, 1-night)');
    }

    // Validate card: must be more than 1000
    if (!card || isNaN(card) || parseInt(card) <= 1000) {
        errors.push('Tablets per card must be greater than 1000');
    }

    // Validate pack: must be more than 0
    if (!pack || isNaN(pack) || parseInt(pack) <= 0) {
        errors.push('Tablets per pack must be greater than 0');
    }

    // Validate perDay: must be more than 0 and less than 90
    if (!perDay || isNaN(perDay) || parseInt(perDay) <= 0 || parseInt(perDay) >= 90) {
        errors.push('Tablets per day must be greater than 0 and less than 90');
    }

    // If there are validation errors, return them
    if (errors.length > 0) {
        return res.status(400).json({
            success: false,
            message: 'Invalid data',
            errors: errors
        });
    }

    // If validation passes, proceed to next middleware
    next();
};

module.exports = {
    validateDrugData
};
