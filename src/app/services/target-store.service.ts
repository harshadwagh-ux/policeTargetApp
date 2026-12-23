import { Injectable } from '@angular/core';
import { Subject, SubjectForm } from '../models/subject.model';

@Injectable({ providedIn: 'root' })
export class TargetStoreService {
  subjects: Subject[] = [
    {
      id: 1001,
      name: 'Arjun Mehta',
      alias: 'Shadow',
      age: 34,
      gender: 'Male',
      nationality: 'Indian',
      category: 'High',
      status: 'Under Surveillance',
      photo:
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=85',
      lastSeen: 'Today, 10:42 AM',
      phone: '+91 98765 43210',
      currentLocation: {
        name: 'Central Railway Station',
        address: 'MG Road, Mumbai',
        time: '10:42 AM',
        latitude: 18.9398,
        longitude: 72.8355,
        status: 'current',
      },
      travelHistory: [
        {
          name: 'Marine Drive',
          address: 'Netaji Subhash Marg',
          time: '8:15 AM',
          latitude: 18.9444,
          longitude: 72.8235,
          status: 'previous',
        },
        {
          name: 'Mumbai Central',
          address: 'Maharashtra',
          time: '9:20 AM',
          latitude: 18.9696,
          longitude: 72.8194,
          status: 'previous',
        },
        {
          name: 'Central Railway Station',
          address: 'MG Road, Mumbai',
          time: '10:42 AM',
          latitude: 18.9398,
          longitude: 72.8355,
          status: 'current',
        },
      ],
      notes: 'Known associate of a monitored network. Currently under active field surveillance.',
    },
    {
      id: 1002,
      name: 'Zara Khan',
      alias: 'Ghost',
      age: 29,
      gender: 'Female',
      nationality: 'Pakistani',
      category: 'Medium',
      status: 'Active',
      photo:
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=85',
      lastSeen: 'Today, 09:18 AM',
      phone: '+91 99887 66554',
      currentLocation: {
        name: 'Phoenix Marketcity',
        address: 'Kurla, Mumbai',
        time: '9:18 AM',
        latitude: 19.086,
        longitude: 72.8898,
        status: 'current',
      },
      travelHistory: [
        {
          name: 'Bandra East',
          address: 'Western Express Highway',
          time: '7:50 AM',
          latitude: 19.0596,
          longitude: 72.8464,
          status: 'previous',
        },
        {
          name: 'Andheri Metro',
          address: 'Andheri East',
          time: '8:35 AM',
          latitude: 19.1197,
          longitude: 72.8464,
          status: 'previous',
        },
        {
          name: 'Phoenix Marketcity',
          address: 'Kurla, Mumbai',
          time: '9:18 AM',
          latitude: 19.086,
          longitude: 72.8898,
          status: 'current',
        },
      ],
      notes: 'Travel pattern under review. No confirmed threat activity in the last 24 hours.',
    },
    {
      id: 1003,
      name: 'Rohit Sharma',
      alias: 'Raptor',
      age: 41,
      gender: 'Male',
      nationality: 'Indian',
      category: 'Low',
      status: 'In Custody',
      photo:
        'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=85',
      lastSeen: 'Yesterday, 06:30 PM',
      phone: '+91 91234 56780',
      currentLocation: {
        name: 'Central Lock-up',
        address: 'Fort Police Station',
        time: '6:30 PM',
        latitude: 18.9322,
        longitude: 72.833,
        status: 'current',
      },
      travelHistory: [
        {
          name: 'CST Junction',
          address: 'Fort, Mumbai',
          time: '5:12 PM',
          latitude: 18.9398,
          longitude: 72.8355,
          status: 'previous',
        },
        {
          name: 'Fort Police Station',
          address: 'DN Road, Mumbai',
          time: '6:30 PM',
          latitude: 18.9322,
          longitude: 72.833,
          status: 'current',
        },
      ],
      notes: 'Detained following a routine identification check. Evidence processing pending.',
    },
    {
      id: 1004,
      name: 'Naina Roy',
      alias: 'Eagle',
      age: 31,
      gender: 'Female',
      nationality: 'Indian',
      category: 'High',
      status: 'Under Surveillance',
      photo:
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=85',
      lastSeen: 'Today, 11:05 AM',
      phone: '+91 94561 27890',
      currentLocation: {
        name: 'Chhatrapati Shivaji Airport',
        address: 'Terminal 2, Mumbai',
        time: '11:05 AM',
        latitude: 19.0896,
        longitude: 72.8656,
        status: 'current',
      },
      travelHistory: [
        {
          name: 'Colaba',
          address: 'South Mumbai',
          time: '8:10 AM',
          latitude: 18.9067,
          longitude: 72.8147,
          status: 'previous',
        },
        {
          name: 'Sion',
          address: 'Eastern Express Highway',
          time: '9:50 AM',
          latitude: 19.039,
          longitude: 72.8619,
          status: 'previous',
        },
        {
          name: 'Chhatrapati Shivaji Airport',
          address: 'Terminal 2, Mumbai',
          time: '11:05 AM',
          latitude: 19.0896,
          longitude: 72.8656,
          status: 'current',
        },
      ],
      notes: 'Recent contact activity requires verification. Monitor public entry and exit points.',
    },
  ];

  constructor() {
    this.subjects = [...this.subjects, ...this.createAdditionalSubjects()];
  }

  private createAdditionalSubjects(): Subject[] {
    const names = [
      ['Vikram Singh', 'Cobra'],
      ['Meera Kapoor', 'Falcon'],
      ['Kabir Ali', 'Maverick'],
      ['Riya Desai', 'Phoenix'],
      ['Sanjay Rao', 'Hunter'],
      ['Isha Nair', 'Orchid'],
      ['Dev Malhotra', 'Wolf'],
      ['Tanya Verma', 'Nova'],
      ['Imran Sheikh', 'Raven'],
      ['Leena Joseph', 'Sparrow'],
      ['Aditya Bose', 'Jaguar'],
      ['Kavya Pillai', 'Lynx'],
      ['Farhan Qureshi', 'Viper'],
      ['Neha Bhat', 'Comet'],
      ['Rahul Iyer', 'Storm'],
      ['Priya Kulkarni', 'Echo'],
      ['Aman Gill', 'Titan'],
      ['Sara Dutta', 'Aurora'],
      ['Mohit Jain', 'Drift'],
      ['Anita Rao', 'Dove'],
      ['Yusuf Khan', 'Blaze'],
    ];
    const categories: Subject['category'][] = ['High', 'Medium', 'Low'];
    const statuses: Subject['status'][] = ['Active', 'Under Surveillance', 'In Custody'];
    const locations: Array<[string, string, number, number]> = [
      ['Bandra Kurla Complex', 'Bandra East', 19.0607, 72.8623],
      ['Navi Mumbai', 'Vashi Sector 17', 19.033, 73.0297],
      ['Thane Station', 'Thane West', 19.186, 72.975],
      ['Dadar Market', 'Central Mumbai', 19.0178, 72.8478],
      ['Juhu Beach', 'Juhu, Mumbai', 19.0973, 72.8265],
      ['Powai Lake', 'Powai, Mumbai', 19.1176, 72.906],
    ];

    return names.map(([name, alias], index) => {
      const locationIndex = index % locations.length;
      const category = categories[index % categories.length];
      const status = statuses[index % statuses.length];
      const id = 1005 + index;
      const [locationName, locationAddress, latitude, longitude] = locations[locationIndex];

      return {
        id,
        name,
        alias,
        age: 24 + ((index * 3) % 24),
        gender: index % 3 === 1 ? 'Female' : 'Male',
        nationality: index % 4 === 0 ? 'Pakistani' : 'Indian',
        category,
        status,
        photo: `https://i.pravatar.cc/600?img=${10 + index}`,
        lastSeen:
          index % 2 === 0
            ? `Today, ${(8 + (index % 5)).toString().padStart(2, '0')}:15 AM`
            : `Yesterday, ${(2 + (index % 5)).toString().padStart(2, '0')}:45 PM`,
        phone: `+91 98${String(1000000 + index * 137).padStart(7, '0')}`,
        currentLocation: {
          name: locationName,
          address: locationAddress,
          time: `${9 + (index % 4)}:${index % 2 === 0 ? '10' : '45'} AM`,
          latitude,
          longitude,
          status: 'current',
        },
        travelHistory: [
          {
            name: 'Old City Junction',
            address: 'South Mumbai',
            time: '7:30 AM',
            latitude: 18.95,
            longitude: 72.833,
            status: 'previous',
          },
          {
            name: 'Central Metro Hub',
            address: 'Mumbai',
            time: '8:20 AM',
            latitude: 19.059,
            longitude: 72.865,
            status: 'previous',
          },
          {
            name: locationName,
            address: locationAddress,
            time: `${9 + (index % 4)}:${index % 2 === 0 ? '10' : '45'} AM`,
            latitude,
            longitude,
            status: 'current',
          },
        ],
        notes: `Mock intelligence record ${id}. Movement and identity details require periodic verification.`,
      };
    });
  }

  add(form: SubjectForm): void {
    const id = Math.max(1000, ...this.subjects.map((item) => item.id)) + 1;
    const location = {
      name: 'Location not updated',
      address: 'Awaiting field confirmation',
      time: 'Just now',
      latitude: 19.076,
      longitude: 72.8777,
      status: 'current' as const,
    };
    this.subjects = [
      ...this.subjects,
      {
        id,
        name: form.name.trim(),
        alias: form.alias?.trim() || 'Unknown',
        age: form.age ?? 30,
        gender: form.gender || 'Not specified',
        nationality: form.nationality?.trim() || 'Unknown',
        category: form.category || 'Low',
        status: form.status || 'Active',
        photo:
          form.photo?.trim() ||
          'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=600&q=85',
        lastSeen: 'Not updated',
        phone: form.phone?.trim() || 'Not available',
        currentLocation: location,
        travelHistory: [location],
        notes: form.notes?.trim() || 'No additional notes.',
      },
    ];
  }

  update(id: number, form: Partial<SubjectForm>): void {
    this.subjects = this.subjects.map((subject) => {
      if (subject.id !== id) return subject;
      return {
        ...subject,
        ...form,
        name: form.name?.trim() || subject.name,
        age: form.age ?? subject.age,
      };
    });
  }

  delete(id: number): void {
    this.subjects = this.subjects.filter((subject) => subject.id !== id);
  }
}
