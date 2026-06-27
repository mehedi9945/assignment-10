import bcrypt from 'bcryptjs';
import User from './models/User.js';
import Class from './models/Class.js';
import ForumPost from './models/ForumPost.js';

export const seedDatabase = async () => {
  try {
    const adminExists = await User.findOne({ email: 'admin@ironpulse.com' });
    
    if (!adminExists) {
      console.log('Seeding initial database data...');
      
      const salt = await bcrypt.genSalt(10);
      const adminPasswordHash = await bcrypt.hash('Password123', salt);
      const trainerPasswordHash = await bcrypt.hash('Password123', salt);

      // Create Admin
      const admin = await User.create({
        name: 'IronPulse Chief Admin',
        email: 'admin@ironpulse.com',
        passwordHash: adminPasswordHash,
        role: 'Admin',
        status: 'Active',
        image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'
      });

      // Create Trainers
      const trainer1 = await User.create({
        name: 'Alex Rivers',
        email: 'alex@ironpulse.com',
        passwordHash: trainerPasswordHash,
        role: 'Trainer',
        status: 'Active',
        image: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=300&q=80'
      });

      const trainer2 = await User.create({
        name: 'Sarah Jenkins',
        email: 'sarah@ironpulse.com',
        passwordHash: trainerPasswordHash,
        role: 'Trainer',
        status: 'Active',
        image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80'
      });

      // Create Standard User
      await User.create({
        name: 'John Doe',
        email: 'john@gmail.com',
        passwordHash: trainerPasswordHash,
        role: 'User',
        status: 'Active',
        image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80'
      });

      // Seed Classes
      const sampleClasses = [
        {
          title: 'Hyper HIIT Beast Blast',
          image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80',
          category: 'HIIT',
          difficulty: 'Advanced',
          duration: '60 Mins',
          schedule: 'Mon, Wed, Fri - 07:00 AM',
          price: 49,
          description: 'Push your aerobic threshold to absolute limit with explosive interval workouts designed for maximum calorie burn and muscular endurance.',
          trainerId: trainer1._id,
          trainerName: trainer1.name,
          status: 'Approved',
          bookingCount: 42
        },
        {
          title: 'Vinyasa Flow & Inner Zen',
          image: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=800&q=80',
          category: 'Yoga',
          difficulty: 'Beginner',
          duration: '45 Mins',
          schedule: 'Tue, Thu - 08:30 AM',
          price: 35,
          description: 'Harmonize mind and posture with fluid dynamic sequences, breathing techniques, and deep muscular stretches tailored for mobility.',
          trainerId: trainer2._id,
          trainerName: trainer2.name,
          status: 'Approved',
          bookingCount: 38
        },
        {
          title: 'Heavy Duty Powerlifting 101',
          image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80',
          category: 'Strength',
          difficulty: 'Intermediate',
          duration: '75 Mins',
          schedule: 'Mon, Sat - 05:00 PM',
          price: 59,
          description: 'Master compounds lifts—squat, bench press, and deadlift—with laser-focused biomechanical form, progressive overload, and hypertrophy principles.',
          trainerId: trainer1._id,
          trainerName: trainer1.name,
          status: 'Approved',
          bookingCount: 29
        },
        {
          title: 'Cardio Core Revolution',
          image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=800&q=80',
          category: 'Cardio',
          difficulty: 'Beginner',
          duration: '50 Mins',
          schedule: 'Wed, Fri - 06:00 PM',
          price: 29,
          description: 'High-energy cardiovascular session integrated with functional abdominal sculpt exercises to strengthen stabilization and burn body fat.',
          trainerId: trainer2._id,
          trainerName: trainer2.name,
          status: 'Approved',
          bookingCount: 34
        },
        {
          title: 'Sculpt & Precision Pilates',
          image: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&w=800&q=80',
          category: 'Pilates',
          difficulty: 'Intermediate',
          duration: '50 Mins',
          schedule: 'Tue, Sat - 09:00 AM',
          price: 45,
          description: 'Low-impact, high-intensity mat work dedicated to pelvic alignment, core stability, and targeted muscle lengthening.',
          trainerId: trainer2._id,
          trainerName: trainer2.name,
          status: 'Approved',
          bookingCount: 21
        },
        {
          title: 'CrossFit Tactical Conditioning',
          image: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&w=800&q=80',
          category: 'Strength',
          difficulty: 'Advanced',
          duration: '90 Mins',
          schedule: 'Sunday - 10:00 AM',
          price: 65,
          description: 'Uncompromising functional conditioning combining Olympic weightlifting, kettlebell circuits, and athletic agility drills.',
          trainerId: trainer1._id,
          trainerName: trainer1.name,
          status: 'Approved',
          bookingCount: 18
        }
      ];

      await Class.insertMany(sampleClasses);

      // Seed Forum Posts
      const samplePosts = [
        {
          title: 'The Blueprint for Rapid Muscle Recovery Post HIIT',
          image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80',
          description: 'Muscle recovery is where real gains happen! Learn why hydration, progressive sleep quality, and active cool-downs dramatically speed up muscle repair and prevent central nervous system fatigue.',
          authorId: trainer1._id,
          authorName: trainer1.name,
          authorRole: trainer1.role,
          likes: [admin._id, trainer2._id],
          dislikes: [],
          comments: [
            {
              userId: admin._id,
              userName: admin.name,
              userImage: admin.image,
              content: 'Fantastic read Alex! Hydration is severely underrated by beginners.',
              createdAt: new Date()
            }
          ]
        },
        {
          title: 'Demystifying Macronutrients: Fueling Your Workouts',
          image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=800&q=80',
          description: 'Carbohydrates are not your enemy! Dive deep into protein synthesis, complex carbs timing around heavy lifting sessions, and healthy fats for hormonal balance.',
          authorId: trainer2._id,
          authorName: trainer2.name,
          authorRole: trainer2.role,
          likes: [admin._id],
          dislikes: [],
          comments: []
        },
        {
          title: 'Why Mind-Muscle Connection Changes Everything in the Gym',
          image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80',
          description: 'Lifting heavy weight is useless if your target muscle group is not firing properly. Discover neurological cueing techniques to maximize fiber recruitment during compound movements.',
          authorId: admin._id,
          authorName: admin.name,
          authorRole: admin.role,
          likes: [trainer1._id],
          dislikes: [],
          comments: []
        }
      ];

      await ForumPost.insertMany(samplePosts);
      console.log('Database seeded successfully!');
    }
  } catch (error) {
    console.error('Error seeding database:', error.message);
  }
};
