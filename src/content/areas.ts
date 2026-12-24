import { BookOpen, Coffee, Heart, House, Signpost, Users, Wallet, Waves } from 'lucide-react'

/** The eight areas of support. Used by the compass dial, the Compass page and the articles. */
export const areas = [
  { slug: 'emotional-wellness', name: 'Emotional wellness', Icon: Heart,
    short: 'Anxiety, low mood, exhaustion, grief, guilt, loneliness, and how to find mental-health support.',
    text: 'Information on anxiety, low mood, emotional exhaustion, grief, guilt, frustration, loneliness and accessing appropriate mental-health support.' },
  { slug: 'stress-management', name: 'Stress management', Icon: Waves,
    short: 'Caregiver stress and burnout, time, boundaries, rest, sleep and competing responsibilities.',
    text: 'Information on caregiver stress, burnout, time management, boundaries, rest, sleep, self-care and managing competing responsibilities.' },
  { slug: 'social-connection', name: 'Social connection', Icon: Users,
    short: 'Peer support, caregiver groups, friendships, online communities, and cultural or faith-based connections.',
    text: 'Information on peer support, caregiver groups, social isolation, community engagement, friendships, online communities and cultural or faith-based connections.' },
  { slug: 'caregiving-education', name: 'Caregiving education', Icon: BookOpen,
    short: 'Dementia, autism, Down syndrome, medications, daily living, mobility, fall prevention and communication.',
    text: "General information on dementia and Alzheimer's disease, autism, Down syndrome, mental-health and behavioural support, medications, daily living, mobility, fall prevention and communication." },
  { slug: 'system-navigation', name: 'System navigation', Icon: Signpost,
    short: 'Finding a family doctor, hospital discharge, home care, long-term care, benefits, free legal services and referrals.',
    text: 'Information on finding a family doctor and navigating healthcare services, hospital discharge, home and community care, long-term care, assisted living, government programs, benefits, free legal services and referrals.' },
  { slug: 'financial-and-employment', name: 'Financial and employment support', Icon: Wallet,
    short: 'Assistance programs, tax credits, disability benefits, caregiver leave, workplace rights and budgeting.',
    text: 'Information on financial pressures, assistance programs, tax credits, disability benefits, workplace accommodations, caregiver leave, employment rights and budgeting.' },
  { slug: 'respite-and-practical', name: 'Respite and practical support', Icon: Coffee,
    short: 'In-home, adult day and emergency respite, home care, transportation, meals and household help.',
    text: 'Information on in-home, adult day, short-term residential and emergency respite, as well as home care, transportation, meal services and household assistance.' },
  { slug: 'family-and-relationships', name: 'Family and relationship wellness', Icon: House,
    short: 'Family communication, shared responsibilities, conflict, care planning, counselling and mediation.',
    text: 'Information on family communication, shared responsibilities, conflict, partner and sibling relationships, family meetings, care planning, and family counselling or mediation.' },
] as const
export type AreaSlug = (typeof areas)[number]['slug']
