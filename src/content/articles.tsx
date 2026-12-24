import type { ReactNode } from 'react'
import type { AreaSlug } from './areas'

export const categories = ['Emotional wellness', 'Caregiving', 'Aging', 'Disability support', 'Family wellness', 'Service navigation', 'Financial information', 'Community connection'] as const
export type Category = (typeof categories)[number]
export type Article = { slug: string; title: string; intro: string; categories: Category[]; areas: AreaSlug[]; updated: string; topic: string; links: [string, string][]; body: ReactNode }

const caregiverHelpline: [string, string] = ['Ontario Caregiver Helpline, 1-833-416-2273', 'https://ontariocaregiver.ca/help/helpline/']
const on211: [string, string] = ['211 Ontario, community and social services', 'https://211ontario.ca/']

export const articles: Article[] = [
  {
    slug: 'understanding-caregiver-stress', title: 'Understanding caregiver stress', updated: 'December 2026', topic: 'health',
    intro: 'How to recognize stress when you support someone else, and some first steps that may help.',
    categories: ['Caregiving', 'Emotional wellness'], areas: ['stress-management', 'emotional-wellness', 'caregiving-education', 'respite-and-practical', 'social-connection'],
    links: [caregiverHelpline, on211],
    body: <>
      <p>Caregiving can involve emotional, physical, social and financial responsibilities. These may become difficult to manage over time, especially when caregivers have limited time, support or opportunities to rest.</p>
      <h2>What you may notice</h2>
      <p>Recognizing stress is an important first step. You may notice changes in your sleep, mood, concentration, relationships, or ability to manage everyday responsibilities.</p>
      <h2>Steps that may help</h2>
      <ul>
        <li>Identify the responsibilities causing the most pressure.</li>
        <li>Consider which tasks you can share or delegate.</li>
        <li>Set realistic boundaries where possible.</li>
        <li>Explore peer support or caregiver groups.</li>
        <li>Speak with a qualified professional if stress is affecting your well-being.</li>
      </ul>
      <p>You do not have to wait until you feel overwhelmed to explore support options.</p>
    </>,
  },
  {
    slug: 'preparing-for-an-appointment', title: 'Preparing for an appointment or service call', updated: 'December 2026', topic: 'health',
    intro: 'A simple way to organize your questions before you speak with a professional or a community service.',
    categories: ['Service navigation', 'Caregiving'], areas: ['system-navigation', 'caregiving-education'],
    links: [['Health811, advice from a registered nurse', 'https://health811.ontario.ca/'], on211],
    body: <>
      <p>Appointments and phone calls can be short, and it is easy to forget what you meant to ask. A page of notes helps you use the time well, whether the conversation is about you or someone you support.</p>
      <h2>Before the conversation</h2>
      <ol>
        <li>Write one sentence about why you are calling or visiting.</li>
        <li>List your questions, with the most important ones first.</li>
        <li>Note what has changed recently, and when you noticed it.</li>
        <li>Gather what you may be asked for, such as a list of medications or the names of services already involved.</li>
        <li>If you are speaking for someone else, ask what they want to say and what they are comfortable sharing.</li>
      </ol>
      <h2>Questions you can ask</h2>
      <ul>
        <li>What are the options, and what does each one involve?</li>
        <li>Who is this service for, and is a referral needed?</li>
        <li>Is there a cost or a waiting list?</li>
        <li>What should I do if things change while we wait?</li>
        <li>Who do I contact with more questions?</li>
        <li>Is an interpreter or another format available?</li>
      </ul>
      <h2>Afterwards</h2>
      <p>Write down what was agreed, who will do it and by when. If something was unclear, it is fine to call back and ask for it to be explained again.</p>
    </>,
  },
  {
    slug: 'family-meeting-about-care', title: 'Holding a family meeting about care', updated: 'December 2026', topic: 'family or legal',
    intro: 'How to plan a calm conversation about sharing responsibilities, with the person receiving care at the centre.',
    categories: ['Family wellness', 'Caregiving'], areas: ['family-and-relationships', 'respite-and-practical', 'stress-management'],
    links: [caregiverHelpline],
    body: <>
      <p>When several people share the care of one person, assumptions can build up. A planned conversation gives everyone the same information and a chance to say what they can realistically do.</p>
      <h2>Plan it together</h2>
      <ul>
        <li>Include the person receiving care in planning and in the meeting, as far as they wish and are able.</li>
        <li>Agree on a time, a place or a video call, and how long you will talk.</li>
        <li>Choose one or two topics. You can meet again for the rest.</li>
      </ul>
      <h2>During the meeting</h2>
      <ol>
        <li>Start with what is going well and what the person receiving care wants.</li>
        <li>List the tasks that need doing, including the ones that are easy to miss, such as paperwork and phone calls.</li>
        <li>Ask each person what they can offer. Help from far away counts, such as booking appointments or a weekly call.</li>
        <li>Write down who will do what, and when you will check in again.</li>
      </ol>
      <h2>If it becomes difficult</h2>
      <p>Take a break and come back to it. If the same disagreement keeps returning, a social worker, family counsellor or mediator may be able to help. Decisions about money, property or legal authority need advice from a qualified professional.</p>
    </>,
  },
  {
    slug: 'finding-community-services-in-ontario', title: 'Finding community services in Ontario', updated: 'December 2026', topic: 'health or social service',
    intro: 'Where to start when you need local help and do not know which organization to call.',
    categories: ['Service navigation', 'Community connection'], areas: ['system-navigation', 'respite-and-practical', 'social-connection'],
    links: [on211, ['Health811', 'https://health811.ontario.ca/'], ['Ontario Health atHome', 'https://ontariohealthathome.ca/'], caregiverHelpline],
    body: <>
      <p>Services in Ontario are run by many different organizations. You do not need to know their names to begin. These public services can help you find the right one.</p>
      <h2>Match your need to a starting point</h2>
      <ul>
        <li><strong>Community and social services:</strong> call 211 or visit 211ontario.ca for programs near you, such as food, housing, transportation and social groups.</li>
        <li><strong>A health question that is not an emergency:</strong> call 811 to speak with a registered nurse.</li>
        <li><strong>Care at home or long-term care:</strong> call Ontario Health atHome at 310-2222. No area code is needed.</li>
        <li><strong>Support for you as a caregiver:</strong> call the Ontario Caregiver Helpline at 1-833-416-2273.</li>
      </ul>
      <h2>What to have ready</h2>
      <ul>
        <li>Your postal code, or that of the person you support.</li>
        <li>A short description of what you need help with.</li>
        <li>The language you prefer, and any accessibility needs.</li>
      </ul>
      <h2>Before you hang up</h2>
      <p>Ask who can use the service, whether you need a referral, what it costs and how long the wait may be. If the service is not the right fit, ask who they suggest you call next.</p>
      <p>If someone is in immediate danger, call 911.</p>
    </>,
  },
  {
    slug: 'time-off-work-to-give-care', title: 'Taking time off work to give care', updated: 'December 2026', topic: 'financial or employment',
    intro: 'An introduction to Employment Insurance caregiving benefits, and questions to ask before you apply.',
    categories: ['Financial information', 'Caregiving'], areas: ['financial-and-employment'],
    links: [['EI caregiving benefits, Government of Canada', 'https://www.canada.ca/en/services/benefits/ei/caregiving.html']],
    body: <>
      <p>If you need time away from work to care for or support someone, you may be able to receive Employment Insurance (EI) caregiving benefits. The Government of Canada decides who is eligible.</p>
      <h2>Three types of benefit</h2>
      <ul>
        <li><strong>Family caregiver benefit for children:</strong> up to 35 weeks, for a critically ill or injured person under 18.</li>
        <li><strong>Family caregiver benefit for adults:</strong> up to 15 weeks, for a critically ill or injured person 18 or over.</li>
        <li><strong>Compassionate care benefit:</strong> up to 26 weeks, for a person of any age who needs end-of-life care.</li>
      </ul>
      <p>Eligible caregivers can share the weeks. Rules and amounts change, so confirm them on the official page before you make plans.</p>
      <h2>Questions for your employer</h2>
      <ul>
        <li>What leave can I take, and is my job protected while I am away?</li>
        <li>Does the workplace offer paid leave, flexible hours or remote work?</li>
        <li>What happens to my health benefits and pension during leave?</li>
        <li>What notice or documents do you need from me?</li>
      </ul>
      <h2>Before you apply</h2>
      <p>Read the official eligibility rules and check which medical certificate is needed. Benefits may be lower than your usual pay, so it can help to review your budget first.</p>
    </>,
  },
]
