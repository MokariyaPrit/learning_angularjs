export interface User {
  id: string;
  name: string;
  avatar: string;
  age: number;
  email: string;
  role: string;
  location: string;
}

export const DUMMY_USERS: User[] = [
  {
    id: 'u1',
    name: 'Jasmine Washington',
    avatar: 'user-1.jpg',
    age: 28,
    email: 'jasmine.w@example.com',
    role: 'user',
    location: 'United States',
  },
  {
    id: 'u2',
    name: 'Emily Thompson',
    avatar: 'user-2.jpg',
    age: 34,
    email: 'emily.t@example.com',
    role: 'admin',
    location: 'Canada',
  },
  {
    id: 'u3',
    name: 'Marcus Johnson',
    avatar: 'user-3.jpg',
    age: 41,
    email: 'marcus.j@example.com',
    role: 'manager',
    location: 'United Kingdom',
  },
  {
    id: 'u4',
    name: 'Ram Bhai',
    avatar: 'user-4.jpg',
    age: 55,
    email: 'ram.b@example.com',
    role: 'user',
    location: 'India',
  },
  {
    id: 'u5',
    name: 'Priya Patel',
    avatar: 'user-5.jpg',
    age: 22,
    email: 'priya.p@example.com',
    role: 'user',
    location: 'India',
  },
  {
    id: 'u6',
    name: 'Arjun Singh',
    avatar: 'user-6.jpg',
    age: 30,
    email: 'arjun.s@example.com',
    role: 'admin',
    location: 'Australia',
  },
  
];