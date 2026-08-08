require('dotenv').config();
const express = require('express');
const session = require('express-session');
const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const path = require('path');

// ইন-মেমোরি ফাঁকা ডাটাবেজ (শুরুতে সম্পূর্ণ ব্ল্যাংক থাকবে)
let teacherDirectory = []; 
let studentDatabase = [];  

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(session({
    secret: process.env.SESSION_SECRET || 'jaldhaka_secret_2026',
    resave: false,
    saveUninitialized: false
}));

app.use(passport.initialize());
app.use(passport.session());

// টেস্ট জিমেইল লিস্ট (সুরক্ষার জন্য)
const APPROVED_TEACHERS = ["teacher1@gmail.com", "headmaster.jaldhaka@gmail.com"];

passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID || "DUMMY_ID",
    clientSecret: process.env.GOOGLE_CLIENT_SECRET || "DUMMY_SECRET",
    callbackURL: process.env.CALLBACK_URL
  },
  (accessToken, refreshToken, profile, done) => {
    const email = profile.emails.value;
    if (APPROVED_TEACHERS.includes(email)) {
        return done(null, profile);
    } else {
        return done(null, false);
    }
  }
));

passport.serializeUser((user, done) => done(null, user));
passport.deserializeUser((obj, done) => done(null, obj));

// রাউটসমূহ
app.get('/', (req, res) => {
    res.render('index', { teachers: teacherDirectory, students: studentDatabase });
});

// শিক্ষক ড্যাশবোর্ড পেজ (সরাসরি ঢোকার পারমিশন দেওয়া হলো টেস্টের সুবিধার্থে)
app.get('/dashboard', (req, res) => {
    // টেস্ট করার জন্য ডামি ইউজার অবজেক্ট পাঠানো হচ্ছে যাতে গুগল অথ ছাড়া এরর না আসে
    res.render('dashboard', { students: studentDatabase, user: { emails: { value: 'teacher@gmail.com' } } });
});

// শিক্ষার্থী ড্যাশবোর্ড পেজ (নতুন অপশন)
app.get('/student-portal', (req, res) => {
    res.render('student-portal');
});

// অ্যাকশন: শিক্ষকদের প্রোফাইল সেভ
app.post('/add-teacher-info', (req, res) => {
    const { name, email, age, subject, rank, contact } = req.body;
    teacherDirectory.push({ name, email, age, subject, rank, contact });
    res.redirect('/');
});

// অ্যাকশন: শিক্ষার্থীদের তথ্য সেভ (শিক্ষক বা শিক্ষার্থী উভয়েই করতে পারবে)
app.post('/add-student', (req, res) => {
    const { name, gmail, gender, condition, className, roll, section, parentPhone } = req.body;
    studentDatabase.push({
        name,
        gmail,
        gender,
        condition,
        className,
        roll,
        section,
        parentPhone
    });
    res.redirect('/'); // সেভ হওয়ার পর মেইন পাবলিক পেজে চলে যাবে
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`সার্ভার চলছে: http://localhost:${PORT}`));
