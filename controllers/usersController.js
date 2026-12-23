import usersStorage from "../storages/usersStorage.js";
import { body, validationResult, matchedData, query } from "express-validator";

const alphaErr = "must only contain letters.";
const lengthErr = "must be between 1 and 10 characters";

const validateUser = [
    body("firstName").trim()
        .isAlpha().withMessage(`First name ${alphaErr}`)
        .isLength({ min: 1, max: 10 }).withMessage(`First name ${lengthErr}`),
    body("lastName").trim()
        .isAlpha().withMessage(`Last name ${alphaErr}`)
        .isLength({ min: 1, max: 10 }).withMessage(`Last name ${lengthErr}`),
    body("email").trim()
        .notEmpty().withMessage("Email is required")
        .bail()
        .isEmail().withMessage("Email must be a valid address"),
    body("age").trim()
        .optional({ values: "falsy" })
        .isInt({ min: 18, max: 120 }).withMessage("Age must be a whole number between 18 and 120"),
    body("bio").trim()
        .optional({ values: "falsy" })
        .isLength({ max: 200 }).withMessage("Bio must be 200 characters or fewer"),
];

const validateSearch = [
    query("name")
        .optional()
        .isString()
        .withMessage("Name must be a single value ")
        .bail()
        .trim(),

    query("email")
        .optional()
        .isString()
        .withMessage("Email must be a single value")
        .bail()
        .trim()
]


export const usersListGet = (req, res) => {
    res.render("index", {
        title: "User list",
        users: usersStorage.getUsers(),
    });
}

export const usersCreateGet = (req, res) => {
    res.render("createUser", {
        title: "Create user",
        user: {}
    })
}

export const usersCreatePost = [validateUser,
    (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).render("createUser", {
                title: "Create user",
                user: req.body,
                errors: errors.array(),
            });
        }
        usersStorage.addUser(matchedData(req));
        res.redirect("/");
    }
]

export const usersUpdateGet = (req, res) => {
    const user = usersStorage.getUser(req.params.id);
    if (!user) return res.status(404).send("user not found");
    res.render("updateUser", {
        title: "Update user",
        user: user,
    })
}

export const usersUpdatePost = [
    validateUser,
    (req, res) => {
        const user = usersStorage.getUser(req.params.id);
        if (!user) return res.status(404).send("user not found");
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).render("updateUser", {
                title: "Update user",
                user: { ...req.body, id: user.id },
                errors: errors.array(),
            });
        }

        usersStorage.updateUser(req.params.id, matchedData(req, { locations: ["body"] }));
        res.redirect("/");
    }
]

export const usersDeletePost = (req, res) => {
    usersStorage.deleteUser(req.params.id);
    res.redirect("/");
}

export const usersSearchGet = [
    validateSearch,
    (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).render("search", {
                title : "Search users", 
                search: {},
                results : null,
                errors: errors.array(),
            })
        }

        const { name = "", email = ""} = matchedData(req);
        const results = name || email ? usersStorage.searchUsers({ name, email}) : null
        res.render("search", {
            title : "Search users",
            search : { name, email},
            results
        })
    }
]