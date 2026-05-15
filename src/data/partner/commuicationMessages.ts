
const templates = [
  { id: "t1", title: "Birthday", body: "Happy Birthday, {{name}}! Enjoy bonus points on us 🥳" },
  { id: "t2", title: "Earned Points", body: "You’ve earned {{points}} points on your last purchase." },
  { id: "t3", title: "We Miss You", body: "It’s been a while! Visit us to get bonus {{bonus}} points." },
]

const deliveries: Array<any> = [
  { time: "2025-10-06 10:00", channel: "SMS", templateTitle: "We Miss You", status: "Delivered", opens: 210 },
  { time: "2025-10-06 14:30", channel: "WhatsApp", templateTitle: "Earned Points", status: "Sent", opens: 0 },
]
export default { templates, deliveries }

