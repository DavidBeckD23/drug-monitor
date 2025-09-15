// Script để thêm dữ liệu mẫu vào database
const mongoose = require('mongoose');
const dotenv = require('dotenv').config();

// Import model
const Drugdb = require('./server/model/model');

// Dữ liệu mẫu
const sampleDrugs = [
    {
        name: "Paracetamol 500mg",
        dosage: "2-morning, 2-afternoon, 2-night",
        card: 2000,
        pack: 10000,
        perDay: 6
    },
    {
        name: "Amoxicillin 500mg",
        dosage: "1-morning, 1-afternoon, 1-night",
        card: 1500,
        pack: 9000,
        perDay: 3
    },
    {
        name: "Ibuprofen 400mg",
        dosage: "1-morning, 1-afternoon, 0-night",
        card: 1200,
        pack: 6000,
        perDay: 2
    },
    {
        name: "Vitamin D3 1000IU",
        dosage: "1-morning, 0-afternoon, 0-night",
        card: 3000,
        pack: 15000,
        perDay: 1
    },
    {
        name: "Metformin 500mg",
        dosage: "1-morning, 1-afternoon, 1-night",
        card: 1800,
        pack: 10800,
        perDay: 4
    },
    {
        name: "Aspirin 100mg",
        dosage: "1-morning, 0-afternoon, 0-night",
        card: 2500,
        pack: 12500,
        perDay: 5
    },
    {
        name: "Omeprazole 20mg",
        dosage: "1-morning, 0-afternoon, 0-night",
        card: 1400,
        pack: 7000,
        perDay: 7
    },
    {
        name: "Lisinopril 10mg",
        dosage: "1-morning, 0-afternoon, 0-night",
        card: 1600,
        pack: 8000,
        perDay: 8
    }
];

// Kết nối database
const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_STR || 'mongodb://localhost:27017/drug-monitor', {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error('Error connecting to MongoDB:', error);
        process.exit(1);
    }
};

// Thêm dữ liệu mẫu
const seedDatabase = async () => {
    try {
        // Xóa dữ liệu cũ (nếu có)
        await Drugdb.deleteMany({});
        console.log('Đã xóa dữ liệu cũ...');

        // Thêm dữ liệu mới
        const createdDrugs = await Drugdb.insertMany(sampleDrugs);
        console.log(`Đã thêm ${createdDrugs.length} thuốc vào database:`);

        createdDrugs.forEach((drug, index) => {
            console.log(`${index + 1}. ${drug.name} - ${drug.dosage}`);
        });

        console.log('\n✅ Dữ liệu mẫu đã được thêm thành công!');
        console.log('Bạn có thể truy cập http://localhost:3100 để xem kết quả');

    } catch (error) {
        console.error('Lỗi khi thêm dữ liệu:', error);
    } finally {
        // Đóng kết nối
        mongoose.connection.close();
        console.log('Đã đóng kết nối database');
    }
};

// Chạy script
const runSeed = async () => {
    await connectDB();
    await seedDatabase();
};

runSeed();
