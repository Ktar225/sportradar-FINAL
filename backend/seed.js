import dotenv from 'dotenv';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import path from 'path';
import { fileURLToPath } from 'url';
import User from './models/User.js';
import Challenge from './models/Challenge.js';
import Activity from './models/Activity.js'; // Ajoutez si nécessaire

// Configuration du chemin absolu
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: './backend/.env' });

console.log('Current working directory:', process.cwd());
console.log('__dirname:', __dirname);

const seedData = async () => {
    try {
        console.log('Tentative de connexion avec URI:', process.env.MONGO_URI);

        await mongoose.connect(process.env.MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
            retryWrites: true,
            w: 'majority'
        });

        console.log('✅ Connecté à MongoDB Atlas');

        // Création des utilisateurs
        const businessUser = await User.create({
            firstName: 'Admin',
            lastName: 'SportRadar',
            email: 'admin@sportradar.com',
            password: 'Admin123',  // Mot de passe en clair, le hook mongoose le hashera
            isBusinessUser: true,
            role: 'admin'
        });

        // Création d'un challenge sportif
        const marathonChallenge = await Challenge.create({
            name: "Marathon Printanier",
            description: "Parcourez 100km en avril",
            goal: 100,
            unit: "km",
            sportType: "running",
            startDate: new Date('2024-04-01'),
            endDate: new Date('2024-04-30'),
            business: businessUser._id,
            rewards: "T-shirt exclusif pour les finishers"
        });

        console.log('✅ Données de test créées :');
        console.log('- Admin:', businessUser.email);
        console.log('- Challenge:', marathonChallenge.name);

        process.exit(0);
    } catch (err) {
        console.error('❌ Erreur:', err.message);
        if (err.name === 'MongoServerError') {
            console.log('Problème de connexion à MongoDB:');
            console.log('- Vérifiez votre connexion Internet');
            console.log('- Whitelistez votre IP dans Atlas');
            console.log('- Vérifiez les identifiants dans .env');
        }
        process.exit(1);
    }
};

seedData();
