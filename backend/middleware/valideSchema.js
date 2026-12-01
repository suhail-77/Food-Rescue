export const validateUser = (req, res, next) => {
    const { name, email } = req.body || {};

    if (!name || typeof name !== "string" || !name.trim()) {
        return res.status(400).json({
            message: "Invalid input: Name is required and must be text",
        });
    }

    if (!email || typeof email !== "string" || !email.trim()) {
        return res.status(400).json({
            message: "Invalid input: Valid email is required",
        });
    }

    next();
};

export const validateTask = (req, res, next) => {
    const { title, category } = req.body || {};

    if (!title || typeof title !== "string" || !title.trim()) {
        return res.status(400).json({
            message: "Invalid input: Title is required and must be text",
        });
    }

    if (!category || typeof category !== "string" || !category.trim()) {
        return res.status(400).json({
            message: "Invalid input: Category is required",
        });
    }

    next();
};

const validateSchema = {
    validateUser,
    validateTask,
    addUser: validateUser,
    updateUser: validateUser,
    addTask: validateTask,
    updateTask: validateTask,
};

export default validateSchema;