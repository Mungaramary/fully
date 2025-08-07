const express = require('express');
const mongoose = require('mongoose');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const cors = require('cors');

const app = express();
const PORT = 3000;

mongoose.connect('mongodb://localhost:27017/okoa_dashboard', {
    useNewUrlParser: true,
    useUnifiedTopology: true
});

const UserSchema = new mongoose.Schema({
    firstName: String,
    otherName: String,
    msisdn: String,
    operatorMsisdn: String,
    agentNo: String,
    storeNo: String,
    businessName: String,
    location: String,
    loanAmount: Number,
    loanBalance: Number,
    amountPaid: Number,
    status: String,
    createdAt: Date,
    lastInterestCalcDate: Date,
    noOfDays: Number
});
const User = mongoose.model('User', UserSchema);

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend/public')));

const upload = multer({ dest: 'uploads/' });

app.post('/upload', upload.single('file'), (req, res) => {
    res.json({ filename: req.file.filename, originalname: req.file.originalname });
});

app.get('/download/:filename', (req, res) => {
    const filePath = path.join(__dirname, '../uploads', req.params.filename);
    if (fs.existsSync(filePath)) {
        res.download(filePath);
    } else {
        res.status(404).send('File not found');
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
