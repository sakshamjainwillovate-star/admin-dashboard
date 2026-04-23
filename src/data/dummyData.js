export const dashboardData = {
  totalCustomers: 120,
  activeMembers: 95,
  attendanceToday: 60,
  payments: {
    paid: 40000,
    pending: 10000
  },
  recentMembers: [
    { id: 1, name: "Alex Johnson", plan: "Pro", status: "Active", joinDate: "2023-10-15" },
    { id: 2, name: "Sarah Williams", plan: "Basic", status: "Active", joinDate: "2023-10-18" },
    { id: 3, name: "Michael Brown", plan: "Elite", status: "Inactive", joinDate: "2023-09-02" },
    { id: 4, name: "Emily Davis", plan: "Pro", status: "Active", joinDate: "2023-10-20" },
    { id: 5, name: "James Wilson", plan: "Basic", status: "Active", joinDate: "2023-10-21" },
  ],
  attendanceTrends: [
    { day: 'Mon', count: 45 },
    { day: 'Tue', count: 52 },
    { day: 'Wed', count: 60 },
    { day: 'Thu', count: 48 },
    { day: 'Fri', count: 55 },
    { day: 'Sat', count: 70 },
    { day: 'Sun', count: 30 },
  ],
  liveClasses: [
    { id: 1, name: "HIIT Blast", trainer: "Coach Marcus", time: "10:00 AM", capacity: "18/20", intensity: "High", status: "Live" },
    { id: 2, name: "Power Yoga", trainer: "Sarah Jen", time: "11:30 AM", capacity: "12/15", intensity: "Medium", status: "Upcoming" },
    { id: 3, name: "Strength Training", trainer: "Dave Iron", time: "02:00 PM", capacity: "8/12", intensity: "High", status: "Upcoming" },
  ]
};
