export type User = {
  id: string;
  name: string;
  phone: string;
  photoUrl: string;
  rating: number;
  trustScore: number;
  tasksCompleted: number;
  earnings: number;
  location: {
    lat: number;
    lng: number;
  };
  createdAt: string;
};

export enum TaskStatus {
  Posted = 'Posted',
  Accepted = 'Accepted',
  InProgress = 'In Progress',
  Completed = 'Completed',
  Paid = 'Paid',
  Disputed = 'Disputed',
  Cancelled = 'Cancelled',
}

export enum TaskCategory {
  Fixing = 'Fixing',
  Delivery = 'Delivery',
  Groceries = 'Groceries',
  HouseholdHelp = 'Household Help',
  Other = 'Other',
}

export type Task = {
  id: string;
  title: string;
  description: string;
  category: TaskCategory;
  price: number;
  location: {
    address: string;
    lat: number;
    lng: number;
  };
  postedBy: string;
  acceptedBy?: string;
  status: TaskStatus;
  images?: string[];
  createdAt: string;
  estimatedTime: number; // in minutes
  poster?: User;
};
