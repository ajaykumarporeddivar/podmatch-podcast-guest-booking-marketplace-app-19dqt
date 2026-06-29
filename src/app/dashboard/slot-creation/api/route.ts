import { NextApiRequest, NextApiResponse } from 'next';

export async function POST(req: NextApiRequest, res: NextApiResponse) {
  const { topicFocus, date, time, duration } = req.body;

  // Create a new booking slot
  const newSlot = {
    id: Date.now(),
    topicFocus,
    date,
    time,
    duration,
  };

  // Return the new booking slot
  return res.status(201).json(newSlot);
}