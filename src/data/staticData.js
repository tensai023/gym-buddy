export const categories = [
  { id: '1', name: 'Weight Loss', active: true },
  { id: '2', name: 'Muscle Gain', active: false },
  { id: '3', name: 'Yoga', active: false },
  { id: '4', name: 'Cardio', active: false },
  { id: '5', name: 'CrossFit', active: false },
];

export const topTrainers = [
  {
    id: '1',
    name: 'Marcus Chen',
    specialty: 'Strength Specialist',
    rating: 4.9,
    image: 'https://randomuser.me/api/portraits/men/32.jpg',
  },
  {
    id: '2',
    name: 'Elena Rodriguez',
    specialty: 'Yoga Master',
    rating: 4.8,
    image: 'https://randomuser.me/api/portraits/women/44.jpg',
  },
  {
    id: '3',
    name: 'Jake Thompson',
    specialty: 'HIIT Expert',
    rating: 4.7,
    image: 'https://randomuser.me/api/portraits/men/75.jpg',
  },
];

export const featuredTrainers = [
  {
    id: '1',
    name: 'Sarah Jenkins',
    specialty: 'Weight Loss & Nutrition Specialist',
    rating: 4.9,
    price: 45,
    image: 'https://randomuser.me/api/portraits/women/65.jpg',
  },
  {
    id: '2',
    name: 'David Miller',
    specialty: 'Professional Bodybuilder',
    rating: 4.7,
    price: 60,
    image: 'https://randomuser.me/api/portraits/men/46.jpg',
  },
  {
    id: '3',
    name: 'Aria Wong',
    specialty: 'Yoga & Mindfulness Coach',
    rating: 5.0,
    price: 55,
    image: 'https://randomuser.me/api/portraits/women/33.jpg',
  },
];

export const trainerProfile = {
  id: '1',
  name: 'Alex Rivers',
  location: 'Los Angeles, California',
  tags: ['HIIT Expert', 'Yoga Specialist'],
  yearsExp: 8,
  clients: 250,
  rating: 4.9,
  price: 75,
  about:
    'Passionate about transforming lives through functional movement and mindful strength training. My approach combines high-intensity interval training with recovery-focused yoga to build a resilient body and mind. Let\'s reach your fitness goals together with a science-backed approach and personalized programming.',
  transformations: [
    { id: '1', image: 'https://randomuser.me/api/portraits/men/85.jpg' },
    { id: '2', image: 'https://randomuser.me/api/portraits/men/86.jpg' },
  ],
  reviews: [
    {
      id: '1',
      name: 'Marcus Chen',
      rating: 5,
      date: '3 days ago',
      text: 'Alex is incredible. The personalized plan really pushed me to my limits but kept me injury-free.',
      image: 'https://randomuser.me/api/portraits/men/32.jpg',
    },
    {
      id: '2',
      name: 'Elena Rodriguez',
      rating: 5,
      date: '1 week ago',
      text: 'Best trainer I\'ve ever had. His knowledge of anatomy and recovery is next level. 5 stars!',
      image: 'https://randomuser.me/api/portraits/women/44.jpg',
    },
  ],
  image: 'https://randomuser.me/api/portraits/men/52.jpg',
};

export const weekDays = [
  { day: 'MON', date: 2 },
  { day: 'TUE', date: 3 },
  { day: 'WED', date: 4 },
  { day: 'THU', date: 5, active: true },
  { day: 'FRI', date: 6 },
];

export const upcomingSession = {
  label: 'UPCOMING SESSION',
  title: 'Leg Day with Marcus',
  time: 'Today at 4:30 PM',
  location: 'Powerlifting Gym',
};

export const progressData = [
  {
    id: '1',
    exercise: 'BENCH PRESS',
    weight: 225,
    unit: 'lbs',
    change: '+2.5%',
    pr: 'PR: 235 lbs (2 reps)',
    progress: 0.85,
  },
  {
    id: '2',
    exercise: 'SQUAT',
    weight: 315,
    unit: 'lbs',
    change: '+5.0%',
    pr: 'PR: 325 lbs (1 rep)',
    progress: 0.9,
  },
];

export const trainerPlans = [
  {
    id: '1',
    title: '8-Week Hypertrophy v2',
    subtitle: 'Assigned by Coach Marcus • Oct 1',
    icon: 'fitness-center',
  },
  {
    id: '2',
    title: 'Bulk Macro Guidelines',
    subtitle: 'Assigned by Coach Marcus • Sep 25',
    icon: 'restaurant',
  },
];

export const chatMessages = [
  {
    id: '1',
    sender: 'trainer',
    name: 'Marcus Chen',
    text: "Hey! Ready for today's leg session? I've updated your squat targets in the tracker. 🏋",
    time: '10:15 AM',
    image: 'https://randomuser.me/api/portraits/men/32.jpg',
  },
  {
    id: '2',
    sender: 'user',
    text: "Definitely! Just finished my pre-workout. See you in 15? I'm feeling strong today!",
    time: '10:17 AM',
    read: true,
  },
  {
    id: '3',
    sender: 'trainer',
    name: 'Marcus Chen',
    text: 'Awesome energy! Check the new targets before we start.',
    time: '10:19 AM',
    image: 'https://randomuser.me/api/portraits/men/32.jpg',
    attachment: {
      title: 'Leg Day - V2.0',
      subtitle: '3 exercises • 45 mins',
    },
  },
];

export const groupMessages = [
  {
    id: '1',
    sender: 'Alex',
    role: 'GYM VETERAN',
    text: "Who's hitting leg day at 6 AM? 💪⚡",
    time: '05:12 AM',
    image: 'https://randomuser.me/api/portraits/men/75.jpg',
  },
  {
    id: '2',
    sender: 'Sarah',
    role: '',
    text: "I'm in! Let's crush those squats. I need to beat my PR today.",
    time: '05:14 AM',
    image: 'https://randomuser.me/api/portraits/women/65.jpg',
  },
  {
    id: '3',
    sender: 'Coach Mike',
    role: 'SHARED A CHALLENGE',
    isChallenge: true,
    challenge: {
      title: '20min HIIT Routine',
      description: 'A high-intensity burner to kickstart your metabolism.',
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400',
    },
    time: '05:16 AM',
    image: 'https://randomuser.me/api/portraits/men/46.jpg',
  },
  {
    id: '4',
    sender: 'You',
    role: '',
    text: 'See you guys there! Setting my alarm now 😊🔥',
    time: '05:27 AM',
    isUser: true,
    read: true,
  },
];

export const bookingData = {
  trainer: {
    name: 'Alex Rivera',
    title: 'Certified Elite Coach',
    rating: 4.9,
    reviews: 120,
    price: 50,
    image: 'https://randomuser.me/api/portraits/men/52.jpg',
  },
  availableTimes: [
    '09:00 AM',
    '10:00 AM',
    '11:30 AM',
    '02:00 PM',
    '04:30 PM',
    '06:00 PM',
  ],
  sessionDuration: 1.5,
  sessionPrice: 75.0,
  serviceFee: 4.5,
};

export const calendarDays = [
  { date: 28, disabled: true },
  { date: 29, disabled: true },
  { date: 30, disabled: true },
  { date: 1 },
  { date: 2 },
  { date: 3 },
  { date: 4 },
  { date: 5, selected: true },
  { date: 6 },
  { date: 7 },
  { date: 8 },
  { date: 9 },
  { date: 10 },
  { date: 11 },
];
