import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowRight, ArrowLeft, Check, ClipboardList } from "lucide-react";
import {
  postTrackingEvent,
  TRACKING_ID,
  LOCATION_ID,
  PROJECT_ID,
} from "@/lib/tracking";

// Custom field IDs returned by the CRM field registry
const CF_CHILD_FIRST_NAME = "ZyswGyMfZqBvFOBFwRw8";
const CF_CHILD_AGE = "WzYFXuLxppY4SNh17eMl";
const CF_INTAKE_RESPONSES = "v2yupqIhmUb8KtWZMBCu";

/* ---------- helpers ---------- */

type Choice = string;

interface CheckboxQuestion {
  type: "checkbox";
  label: string;
  options: Choice[];
  columns?: boolean;
}

interface RadioQuestion {
  type: "radio";
  label: string;
  options: Choice[];
}

interface SelectQuestion {
  type: "select";
  label: string;
  options: Choice[];
}

interface TextQuestion {
  type: "text";
  label: string;
  placeholder?: string;
}

interface TextareaQuestion {
  type: "textarea";
  label: string;
  placeholder?: string;
  optional?: boolean;
}

interface ConditionalQuestion {
  type: "conditional";
  label: string;
  trigger: string; // the value that reveals the follow-up
  options: Choice[];
  followUpLabel: string;
}

type Question =
  | CheckboxQuestion
  | RadioQuestion
  | SelectQuestion
  | TextQuestion
  | TextareaQuestion
  | ConditionalQuestion;

interface Section {
  title: string;
  questions: Question[];
}

/* ---------- form definition ---------- */

const sections: Section[] = [
  {
    title: "Child + Family Snapshot",
    questions: [
      {
        type: "text",
        label: "Child's first name",
        placeholder: "First name",
      },
      {
        type: "text",
        label: "Child's age",
        placeholder: "e.g. 6",
      },
      {
        type: "checkbox",
        label:
          "Who lives in the child's primary household? (check all that apply)",
        options: [
          "Mom",
          "Dad",
          "Stepparent",
          "Sibling(s)",
          "Grandparent(s)",
          "Other relatives",
          "Shared custody / two households",
          "Other",
        ],
      },
      {
        type: "checkbox",
        label: "Who regularly cares for your child?",
        options: [
          "Parent(s)",
          "Grandparent(s)",
          "Babysitter / nanny",
          "Daycare / preschool",
          "After-school program",
          "Other family",
          "Other",
        ],
      },
      {
        type: "checkbox",
        label: "After school / daytime routine usually includes:",
        options: [
          "Home with parent/caregiver",
          "After-school care",
          "Grandparent/relative",
          "Sports/activity",
          "Therapy appointment(s)",
          "Childcare",
          "Varies by day",
          "Other",
        ],
      },
      {
        type: "checkbox",
        label: "Activities and interests:",
        options: [
          "Outdoor play",
          "Sports",
          "Swimming",
          "Dance/gymnastics",
          "Martial arts",
          "Playground",
          "Arts/crafts",
          "Music",
          "Building / LEGO",
          "Pretend play",
          "Video games",
          "Reading",
          "Animals",
          "Other",
        ],
      },
      {
        type: "textarea",
        label: "What are your child's strongest interests or strengths?",
        placeholder: "Tell me what lights them up...",
      },
    ],
  },
  {
    title: "Main Concerns + Goals",
    questions: [
      {
        type: "checkbox",
        label: "What are you currently concerned about?",
        options: [
          "Meltdowns / big reactions",
          "Aggression",
          "Impulsivity",
          "Attention",
          "Hyperactivity / constant movement",
          "Sensory seeking",
          "Sensory sensitivities",
          "Transitions",
          "Unexpected changes",
          "Following directions",
          "Frustration tolerance",
          "Anxiety / avoidance",
          "Morning routine",
          "After-school behavior",
          "Homework / school",
          "Mealtimes",
          "Bedtime / sleep",
          "Sibling conflict",
          "Screen transitions",
          "Toileting",
          "Other",
        ],
      },
      {
        type: "textarea",
        label: "What are the THREE biggest concerns you want help with?",
        placeholder: "List your top three...",
      },
      {
        type: "textarea",
        label:
          "If ONE thing became easier over the next month, what would make the biggest difference?",
        placeholder: "The one thing that would change your daily life...",
      },
      {
        type: "textarea",
        label: "What are your main goals for this consultation?",
        placeholder: "What do you want to walk away with?",
      },
    ],
  },
  {
    title: "Pregnancy, Birth + Early Development",
    questions: [
      {
        type: "radio",
        label: "Gestational age at birth:",
        options: [
          "Under 28 weeks",
          "28-31 weeks",
          "32-36 weeks",
          "37-40 weeks",
          "41+ weeks",
          "Unsure",
        ],
      },
      {
        type: "radio",
        label: "Delivery:",
        options: [
          "Vaginal",
          "C-section",
          "Assisted vaginal delivery",
          "Unsure / prefer not to say",
        ],
      },
      {
        type: "checkbox",
        label: "Birth / newborn history:",
        options: [
          "No known complications",
          "Pregnancy complication",
          "Labor/delivery complication",
          "Breathing support",
          "NICU stay",
          "Jaundice treatment",
          "Low birth weight",
          "Feeding difficulty",
          "Other",
        ],
      },
      {
        type: "textarea",
        label:
          "If there were significant birth/newborn complications, briefly explain.",
        placeholder: "Optional — share only what feels relevant.",
        optional: true,
      },
      {
        type: "checkbox",
        label: "Early feeding:",
        options: [
          "Breastfed",
          "Bottle-fed breast milk",
          "Formula",
          "Combination",
          "Tube feeding",
          "Difficulty latching",
          "Weak suck",
          "Coughing/choking",
          "Reflux",
          "Poor weight gain",
          "Very long feeds",
          "Difficulty with textures",
          "Tongue/lip tie concern",
          "No feeding concerns",
          "Other",
        ],
      },
      {
        type: "checkbox",
        label: "Early development:",
        options: [
          "No concerns",
          "Motor delay",
          "Speech/language delay",
          "Feeding delay",
          "Social/emotional concern",
          "Toileting delay",
          "Early Intervention",
          "Regression / loss of skill",
          "Other",
        ],
      },
      {
        type: "textarea",
        label:
          "Anything significant about early development you want me to know?",
        placeholder: "Optional.",
        optional: true,
      },
    ],
  },
  {
    title: "Medical History",
    questions: [
      {
        type: "checkbox",
        label: "Current diagnoses / known conditions:",
        options: [
          "ADHD",
          "Autism",
          "Anxiety",
          "Developmental delay",
          "Learning disorder",
          "Speech/language diagnosis",
          "Sensory processing concerns",
          "Allergies",
          "Asthma",
          "Reflux",
          "Constipation",
          "Sleep disorder/concern",
          "Seizure disorder",
          "Headaches/migraines",
          "Vision problem",
          "Hearing problem",
          "Other diagnosis",
          "No formal diagnosis",
        ],
      },
      {
        type: "checkbox",
        label: "Medical history:",
        options: [
          "No major history",
          "Hospitalization",
          "Surgery",
          "Major illness",
          "Significant injury",
          "Frequent ear infections",
          "Frequent respiratory illness",
          "Other",
        ],
      },
      {
        type: "text",
        label: "Current medications",
        placeholder: "List any medications, or write 'none'",
      },
      {
        type: "text",
        label: "Current vitamins / supplements",
        placeholder: "List any supplements, or write 'none'",
      },
      {
        type: "checkbox",
        label: "Current physical symptoms:",
        options: [
          "Frequent belly aches",
          "Constipation",
          "Loose stools / diarrhea",
          "Reflux / heartburn",
          "Headaches",
          "Pain complaints",
          "Fatigue",
          "Frequent congestion",
          "Breathing concerns",
          "Wheezing / asthma",
          "Frequent ear issues",
          "Other",
          "None",
        ],
      },
      {
        type: "textarea",
        label:
          "If you checked a recurring symptom above, anything important I should know?",
        placeholder: "Optional.",
        optional: true,
      },
    ],
  },
  {
    title: "Providers + Previous Support",
    questions: [
      {
        type: "checkbox",
        label: "Who has your child seen or currently sees?",
        options: [
          "Pediatrician / PCP",
          "Occupational therapist",
          "Physical therapist",
          "Speech therapist",
          "Psychologist",
          "Psychiatrist",
          "Counselor / therapist",
          "BCBA / behavioral provider",
          "Developmental pediatrician",
          "Neurologist",
          "ENT",
          "Gastroenterologist",
          "Allergist / pulmonologist",
          "Dentist / orthodontist",
          "Other specialist",
          "Only primary care",
        ],
      },
      {
        type: "checkbox",
        label: "Previous/current interventions:",
        options: [
          "Early Intervention",
          "OT",
          "PT",
          "Speech",
          "Feeding therapy",
          "Behavioral therapy",
          "Counseling / psychotherapy",
          "Parent training",
          "Medication",
          "School-based services",
          "Dietary changes",
          "Supplements",
          "Sensory strategies",
          "None",
          "Other",
        ],
      },
      {
        type: "textarea",
        label: "What has helped the MOST so far?",
        placeholder:
          "Even small wins matter — tell me what's made a difference.",
      },
    ],
  },
  {
    title: "Sleep + Airway",
    questions: [
      {
        type: "radio",
        label: "Sleep schedule:",
        options: [
          "Bedtime/wake time fairly consistent",
          "Schedule varies by 1-2 hours",
          "Schedule varies significantly",
          "Unsure",
        ],
      },
      {
        type: "checkbox",
        label: "Sleep / airway signs:",
        options: [
          "Snoring",
          "Sleeps with mouth open",
          "Daytime mouth breathing",
          "Chronically stuffy nose",
          "Restless sleeper",
          "Frequent waking",
          "Sweats during sleep",
          "Grinds teeth",
          "Unusual sleep positions",
          "Nightmares / night terrors",
          "Bedwetting",
          "Hard to wake",
          "Wakes tired",
          "Daytime sleepiness",
          "Difficulty falling asleep",
          "None",
        ],
      },
      {
        type: "radio",
        label: "Typical time to fall asleep:",
        options: [
          "Under 15 min",
          "15-30 min",
          "30-60 min",
          "Over 60 min",
          "Varies",
        ],
      },
      {
        type: "textarea",
        label: "Anything else important about sleep?",
        placeholder: "Optional.",
        optional: true,
      },
    ],
  },
  {
    title: "Eating, Digestion + Bathroom",
    questions: [
      {
        type: "checkbox",
        label: "Eating / oral patterns:",
        options: [
          "No major concern",
          "Very selective eater",
          "Avoids textures",
          "Gags easily",
          "Chewing difficulty",
          "Swallowing concern",
          "Overstuffs mouth",
          "Very slow eater",
          "Very fast eater",
          "Strong flavor seeking",
          "Chews non-food items",
          "Other",
        ],
      },
      {
        type: "radio",
        label: "Bowel movement frequency:",
        options: [
          "Daily",
          "Every other day",
          "Less than every other day",
          "Multiple times/day",
          "Highly variable",
          "Unsure",
        ],
      },
      {
        type: "radio",
        label: "Stool is usually:",
        options: [
          "Soft / formed",
          "Hard / pellet-like",
          "Loose / watery",
          "Very large",
          "Painful to pass",
          "Variable",
          "Unsure",
        ],
      },
      {
        type: "checkbox",
        label: "GI / toileting concerns:",
        options: [
          "Belly aches",
          "Constipation",
          "Stool withholding",
          "Diarrhea",
          "Reflux",
          "Nausea",
          "Pain with bowel movement",
          "Daytime accidents",
          "Nighttime accidents",
          "Toileting resistance",
          "No concerns",
          "Other",
        ],
      },
      {
        type: "textarea",
        label: "Anything significant about eating, digestion or toileting?",
        placeholder: "Optional.",
        optional: true,
      },
    ],
  },
  {
    title: "Vision, Hearing + Oral Motor",
    questions: [
      {
        type: "checkbox",
        label: "Vision:",
        options: [
          "No known concern",
          "Wears glasses",
          "Under evaluation",
          "Squints / eye strain",
          "Other",
        ],
      },
      {
        type: "checkbox",
        label: "Hearing:",
        options: [
          "No known concern",
          "Hearing concern",
          "Frequent ear infections",
          "Hearing test completed",
          "Other",
        ],
      },
      {
        type: "checkbox",
        label: "Oral-motor / mouth:",
        options: [
          "No known concern",
          "Drooling",
          "Chewing difficulty",
          "Swallowing concern",
          "Speech clarity concern",
          "Oral sensitivity",
          "Open-mouth posture",
          "Other",
        ],
      },
    ],
  },
  {
    title: "School / Daycare",
    questions: [
      {
        type: "checkbox",
        label: "Current supports:",
        options: [
          "IEP",
          "504",
          "Informal accommodations",
          "Special education",
          "School-based OT",
          "School-based PT",
          "School-based speech",
          "Counseling",
          "No supports",
          "Not school-aged",
          "Unsure",
        ],
      },
      {
        type: "checkbox",
        label: "Teacher / school concerns:",
        options: [
          "No concerns reported",
          "Attention",
          "Impulsivity",
          "Following directions",
          "Transitions",
          "Sitting / staying with group",
          "Emotional regulation",
          "Aggression",
          "Peer relationships",
          "Work completion",
          "Learning / academics",
          "Handwriting / fine motor",
          "Noise / sensory overload",
          "Recess / unstructured time",
          "Other",
        ],
      },
      {
        type: "textarea",
        label: "Anything important the teacher or school has told you?",
        placeholder: "Optional.",
        optional: true,
      },
    ],
  },
  {
    title: "Daily Rhythm + Common Stress Points",
    questions: [
      {
        type: "checkbox",
        label: "Hardest parts of the day:",
        options: [
          "Waking",
          "Getting dressed",
          "Breakfast",
          "Leaving home",
          "School drop-off",
          "School day",
          "Pickup",
          "After school",
          "Homework",
          "Dinner",
          "Bath/shower",
          "Bedtime",
          "Weekends",
          "Errands / community outings",
          "Unstructured time",
          "Other",
        ],
      },
      {
        type: "checkbox",
        label: "Behavior tends to be harder with:",
        options: [
          "Poor sleep",
          "Hunger",
          "Fatigue",
          "Being rushed",
          "Unexpected changes",
          "Stopping screens",
          "Homework",
          "Difficult tasks",
          "Being told no",
          "Waiting",
          "Transitions",
          "Crowds / noise",
          "Unstructured time",
          "Sibling interactions",
          "Separation",
          "Illness",
          "Too much screen time",
          "Not sure",
          "Other",
        ],
      },
      {
        type: "radio",
        label: "Typical recreational screen time:",
        options: [
          "Under 1 hr/day",
          "1-2 hrs/day",
          "2-4 hrs/day",
          "4+ hrs/day",
          "Varies greatly",
        ],
      },
      {
        type: "radio",
        label: "Typical active movement / outdoor play:",
        options: [
          "Under 30 min/day",
          "30-60 min/day",
          "1-2 hrs/day",
          "2+ hrs/day",
          "Varies greatly",
        ],
      },
    ],
  },
  {
    title: "Transitions + Changes",
    questions: [
      {
        type: "radio",
        label: "When stopping a preferred activity, your child usually:",
        options: [
          "Transitions easily",
          "Needs a reminder",
          "Needs countdown / repeated reminders",
          "Negotiates / delays",
          "Cries",
          "Yells",
          "Runs away",
          "Becomes aggressive",
          "Shuts down",
          "Has prolonged meltdown",
          "Depends on activity",
          "Other",
        ],
      },
      {
        type: "radio",
        label: "Unexpected changes in plans usually lead to:",
        options: [
          "Adjusts easily",
          "Asks many questions",
          "Needs reassurance",
          "Becomes anxious",
          "Protests",
          "Cries / yells",
          "Shuts down",
          "Meltdown",
          "Aggression",
          "Depends on change",
        ],
      },
      {
        type: "checkbox",
        label: "What tends to help transitions?",
        options: [
          "Verbal warning",
          "Countdown",
          "Timer",
          "Visual schedule",
          "First/then language",
          "Choices",
          "Reward / reinforcement",
          "Physical movement break",
          "Distraction / redirection",
          "Adult stays close",
          "Nothing consistently helps",
          "Other",
        ],
      },
    ],
  },
  {
    title: "Meltdowns / Dysregulation + Recovery",
    questions: [
      {
        type: "radio",
        label: "Typical frequency:",
        options: [
          "Multiple times/day",
          "Daily",
          "Several times/week",
          "Weekly",
          "Less than weekly",
          "Varies",
        ],
      },
      {
        type: "radio",
        label: "Typical duration:",
        options: [
          "Under 5 min",
          "5-10 min",
          "10-20 min",
          "20-30 min",
          "30-60 min",
          "Over 60 min",
        ],
      },
      {
        type: "radio",
        label: "Typical time to return to usual baseline:",
        options: [
          "Under 5 min",
          "5-15 min",
          "15-30 min",
          "30-60 min",
          "More than 1 hour",
          "Can affect rest of day",
        ],
      },
      {
        type: "checkbox",
        label: "During dysregulation, you may see:",
        options: [
          "Crying",
          "Yelling/screaming",
          "Hitting/kicking",
          "Throwing",
          "Breaking items",
          "Running away",
          "Hiding",
          "Freezing/shutting down",
          "Repeated arguing",
          "Self-directed behavior",
          "Rapid breathing",
          "Cannot tolerate talking",
          "Other",
        ],
      },
      {
        type: "checkbox",
        label: "What helps recovery?",
        options: [
          "Quiet space",
          "Parent nearby",
          "Being alone",
          "Deep pressure / hugs",
          "Movement",
          "Outside time",
          "Music",
          "Screen",
          "Favorite object/activity",
          "Food/drink",
          "Talking after calm",
          "Nothing consistent",
          "Other",
        ],
      },
      {
        type: "textarea",
        label:
          "Briefly describe the ONE behavior or meltdown pattern you most want help understanding.",
        placeholder:
          "The pattern you keep seeing and can't quite figure out...",
      },
    ],
  },
  {
    title: "Sensory + Regulation Map",
    questions: [
      {
        type: "checkbox",
        label: "Movement / vestibular — SEEKING:",
        options: [
          "Constantly moving",
          "Spins",
          "Jumps",
          "Climbs",
          "Loves swings",
          "Runs frequently",
          "Seeks fast movement",
          "Upside-down play",
          "None noticed",
        ],
      },
      {
        type: "checkbox",
        label: "Movement / vestibular — AVOIDING / SENSITIVE:",
        options: [
          "Avoids swings",
          "Fearful of heights",
          "Dislikes feet off ground",
          "Motion sickness",
          "Avoids playground equipment",
          "Becomes overwhelmed by movement",
          "None noticed",
        ],
      },
      {
        type: "checkbox",
        label: "Body input / proprioception — SEEKING:",
        options: [
          "Crashes into things",
          "Wrestles / rough play",
          "Pushes / pulls",
          "Chews objects",
          "Seeks tight spaces",
          "Seeks hugs / squeezing",
          "Uses too much force",
          "Stomps",
          "Carries heavy things",
          "None noticed",
        ],
      },
      {
        type: "checkbox",
        label: "Touch:",
        options: [
          "Touches everything",
          "Seeks messy play",
          "Seeks rubbing/textures",
          "Avoids messy hands",
          "Dislikes tags/seams",
          "Dislikes haircuts",
          "Dislikes nail cutting",
          "Dislikes toothbrushing",
          "Dislikes bathing",
          "Avoids unexpected touch",
          "None noticed",
        ],
      },
      {
        type: "checkbox",
        label: "Sound:",
        options: [
          "Makes lots of noise",
          "Seeks loud sounds",
          "Repeats sounds",
          "Covers ears",
          "Startles easily",
          "Overwhelmed in noisy places",
          "Distracted by background noise",
          "Avoids appliances/toilets",
          "None noticed",
        ],
      },
      {
        type: "checkbox",
        label: "Visual:",
        options: [
          "Seeks lights / visual movement",
          "Watches spinning objects",
          "Distracted by visual activity",
          "Bothered by bright lights",
          "Overwhelmed by clutter",
          "Difficulty finding items",
          "None noticed",
        ],
      },
      {
        type: "checkbox",
        label: "Oral / taste / smell:",
        options: [
          "Chews non-food items",
          "Seeks crunchy/chewy foods",
          "Seeks strong flavors",
          "Smells objects",
          "Very limited textures",
          "Gags at smells/textures",
          "Avoids strong smells",
          "Overstuffs mouth",
          "None noticed",
        ],
      },
      {
        type: "checkbox",
        label: "Interoception / internal body awareness:",
        options: [
          "Misses hunger cues",
          "Misses thirst cues",
          "Waits too long to toilet",
          "Doesn't notice hot/cold",
          "Difficulty identifying pain",
          "Doesn't notice fatigue",
          "Difficulty recognizing rising emotions",
          "Suddenly goes from 'fine' to overwhelmed",
          "None noticed",
        ],
      },
      {
        type: "radio",
        label: "Overall sensory pattern you notice:",
        options: [
          "Seems to seek lots of input",
          "Seems easily overwhelmed by input",
          "Seems to miss / under-register input",
          "Different depending on sensory system",
          "Changes depending on fatigue/stress",
          "Not sure",
        ],
      },
      {
        type: "textarea",
        label:
          "What does your child seem to CRAVE or repeatedly seek throughout the day?",
        placeholder: "The things they can't get enough of...",
      },
      {
        type: "textarea",
        label: "What does your child strongly AVOID or become overwhelmed by?",
        placeholder: "The things that always seem too much...",
      },
    ],
  },
  {
    title: "Parent Perspective",
    questions: [
      {
        type: "textarea",
        label: "What have you tried that has helped, even a little?",
        placeholder: "Anything that's made even a small difference.",
      },
      {
        type: "textarea",
        label: "What are you most worried about right now?",
        placeholder: "Be honest — this helps me prepare.",
      },
      {
        type: "textarea",
        label: "What do you most want to understand about your child?",
        placeholder: "The question underneath all the questions.",
      },
      {
        type: "textarea",
        label: "Is there anything important I did not ask?",
        placeholder: "Optional.",
        optional: true,
      },
    ],
  },
  {
    title: "Safety + Scope",
    questions: [
      {
        type: "checkbox",
        label: "Current safety concerns:",
        options: [
          "None",
          "Aggression toward others",
          "Running / elopement",
          "Dangerous climbing / impulsivity",
          "Self-directed injury",
          "Unsafe behavior in car/parking lots",
          "Other",
        ],
      },
      {
        type: "textarea",
        label: "If there is a current safety concern, briefly explain.",
        placeholder: "Optional.",
        optional: true,
      },
    ],
  },
];

/* ---------- reusable field components ---------- */

function CheckGroup({
  options,
  value,
  onChange,
}: {
  options: Choice[];
  value: string[];
  onChange: (v: string[]) => void;
}) {
  const toggle = (opt: string) => {
    if (value.includes(opt)) onChange(value.filter((v) => v !== opt));
    else onChange([...value, opt]);
  };
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
      {options.map((opt) => (
        <label
          key={opt}
          className="flex items-start gap-3 cursor-pointer text-primary/80 hover:text-primary transition-colors"
        >
          <Checkbox
            checked={value.includes(opt)}
            onCheckedChange={() => toggle(opt)}
            className="mt-0.5"
          />
          <span className="text-sm font-light leading-snug">{opt}</span>
        </label>
      ))}
    </div>
  );
}

function RadioGroupField({
  options,
  value,
  onChange,
}: {
  options: Choice[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <RadioGroup value={value} onValueChange={onChange} className="grid gap-2">
      {options.map((opt) => (
        <label
          key={opt}
          className="flex items-center gap-3 cursor-pointer text-primary/80 hover:text-primary transition-colors"
        >
          <RadioGroupItem value={opt} />
          <span className="text-sm font-light leading-snug">{opt}</span>
        </label>
      ))}
    </RadioGroup>
  );
}

function SelectField({
  options,
  value,
  onChange,
}: {
  options: Choice[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className="bg-background rounded-sm h-11">
        <SelectValue placeholder="Select one..." />
      </SelectTrigger>
      <SelectContent>
        {options.map((opt) => (
          <SelectItem key={opt} value={opt}>
            {opt}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

/* ---------- page ---------- */

export default function Intake() {
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({});
  // Contact info — maps to standard CRM fields so the submission creates/updates the right contact
  const [contact, setContact] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
  });
  const [contactError, setContactError] = useState<string | null>(null);

  const totalSteps = sections.length;
  const section = sections[step];

  const setAnswer = (key: string, val: string | string[]) => {
    setAnswers((prev) => ({ ...prev, [key]: val }));
  };

  const goNext = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setStep((s) => Math.min(s + 1, totalSteps - 1));
  };

  const goBack = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setStep((s) => Math.max(s - 1, 0));
  };

  const buildIntakeResponses = () => {
    const lines: string[] = [];
    sections.forEach((sec, si) => {
      lines.push(`\n## ${sec.title}`);
      sec.questions.forEach((q, qi) => {
        const key = `${si}-${qi}`;
        const val = answers[key];
        const formatted = Array.isArray(val)
          ? val.join(", ")
          : (val as string) || "";
        lines.push(`- ${q.label}: ${formatted || "—"}`);
      });
    });
    return lines.join("\n");
  };

  const handleSubmit = () => {
    // Require contact info so the submission maps to a real CRM contact
    if (
      !contact.firstName.trim() ||
      !contact.lastName.trim() ||
      !contact.email.trim() ||
      !contact.phone.trim()
    ) {
      setContactError(
        "Please add your name, email, and phone so I can match this to your booking.",
      );
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const childFirstName = (answers["0-0"] as string) || "";
    const childAge = (answers["0-1"] as string) || "";

    const trackingPayload = {
      type: "external_form_submission" as const,
      timestamp: Date.now(),
      formId: "behavior-regulation-intake",
      formData: {
        first_name: contact.firstName.trim(),
        last_name: contact.lastName.trim(),
        email: contact.email.trim(),
        phone: contact.phone.trim(),
      },
      formLabels: {
        first_name: "Parent First Name",
        last_name: "Parent Last Name",
        email: "Email",
        phone: "Phone",
      },
      url: window.location.href,
      title: document.title,
      path: window.location.pathname,
      userAgent: navigator.userAgent,
      trackingId: TRACKING_ID,
      locationId: LOCATION_ID,
      projectId: PROJECT_ID,
      sessionId: crypto.randomUUID(),
      properties: {
        deviceType: /Mobile|Android|iPhone/i.test(navigator.userAgent)
          ? "mobile"
          : "desktop",
        source: "ai_studio",
        projectId: PROJECT_ID,
        formName: "Behavior + Regulation Parent Intake",
      },
    };

    postTrackingEvent(trackingPayload, {
      customFields: {
        [CF_CHILD_FIRST_NAME]: {
          value: childFirstName,
          label: "Child's First Name",
        },
        [CF_CHILD_AGE]: {
          value: childAge,
          label: "Child's Age",
        },
        [CF_INTAKE_RESPONSES]: {
          value: buildIntakeResponses(),
          label: "Intake Responses",
        },
      },
    });

    setContactError(null);
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  /* ---------- success screen ---------- */

  if (submitted) {
    return (
      <div className="min-h-screen bg-background text-foreground font-sans flex flex-col">
        <header className="pt-8 px-6">
          <div className="max-w-5xl mx-auto flex justify-center">
            <img
              src="https://vibe.filesafe.space/1791786433923042602/attachments/5eda0787-cadd-4631-a0bb-4c453c9e6c45.png"
              alt="Modern Mom University Logo"
              className="h-14 md:h-16 object-contain"
            />
          </div>
        </header>
        <main className="flex-1 flex items-center justify-center px-6 py-24">
          <div className="max-w-xl text-center">
            <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-8">
              <Check className="w-8 h-8 text-accent" strokeWidth={1.5} />
            </div>
            <h1 className="font-serif text-3xl md:text-5xl text-primary leading-tight mb-6">
              You're all set.
            </h1>
            <p className="text-lg text-primary/80 font-light leading-relaxed mb-4">
              Thank you for taking the time to fill this out. I'll review
              everything before our call so we can spend our time on strategy,
              not backstory.
            </p>
            <p className="text-lg text-primary/80 font-light leading-relaxed mb-10">
              Check your email for your Zoom link and a few more details. I'm
              looking forward to it.
            </p>
            <p className="text-sm text-primary/60 font-light leading-relaxed">
              — Lindsey
            </p>
          </div>
        </main>
      </div>
    );
  }

  /* ---------- form screen ---------- */

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      {/* Logo */}
      <header className="pt-8 px-6">
        <div className="max-w-5xl mx-auto flex justify-center">
          <img
            src="https://vibe.filesafe.space/1791786433923042602/attachments/5eda0787-cadd-4631-a0bb-4c453c9e6c45.png"
            alt="Modern Mom University Logo"
            className="h-14 md:h-16 object-contain"
          />
        </div>
      </header>

      {/* Intro band */}
      <section className="max-w-2xl mx-auto px-6 pt-12 pb-8 text-center">
        <div className="w-12 h-12 rounded-full bg-primary/5 flex items-center justify-center mx-auto mb-6">
          <ClipboardList className="w-6 h-6 text-accent" strokeWidth={1.5} />
        </div>
        <p className="text-xs tracking-widest uppercase text-accent font-medium mb-4">
          Behavior + Regulation Parent Intake
        </p>
        <h1 className="font-serif text-3xl md:text-5xl text-primary leading-tight mb-4">
          Let's get the full picture.
        </h1>
        <p className="text-lg text-primary/80 font-light leading-relaxed">
          This helps me understand your child before we meet. Most of it is
          checkboxes — take your time, and know there are no wrong answers.
        </p>
      </section>

      {/* Progress bar */}
      <div className="max-w-2xl mx-auto px-6 mb-12">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs tracking-widest uppercase text-primary/50 font-medium">
            Section {step + 1} of {totalSteps}
          </span>
          <span className="text-xs text-primary/50 font-light">
            {Math.round(((step + 1) / totalSteps) * 100)}%
          </span>
        </div>
        <div className="h-1 bg-border/60 rounded-full overflow-hidden">
          <div
            className="h-full bg-accent transition-all duration-500 ease-out"
            style={{ width: `${((step + 1) / totalSteps) * 100}%` }}
          />
        </div>
      </div>

      {/* Contact info — only on the first step, so the submission maps to the right CRM contact */}
      {step === 0 && (
        <div className="max-w-2xl mx-auto px-6 mb-12">
          <div className="border border-border/50 bg-card/30 rounded-sm p-6 sm:p-8 space-y-6">
            <div>
              <p className="text-xs tracking-widest uppercase text-accent font-medium mb-2">
                Your Contact Info
              </p>
              <p className="text-sm text-primary/70 font-light leading-relaxed">
                So I can match this intake to your booking. This stays private.
              </p>
            </div>
            {contactError && (
              <p className="text-sm text-destructive font-light">
                {contactError}
              </p>
            )}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="ci-first" className="text-sm text-primary">
                  First name
                </Label>
                <Input
                  id="ci-first"
                  value={contact.firstName}
                  onChange={(e) =>
                    setContact({ ...contact, firstName: e.target.value })
                  }
                  className="bg-background rounded-sm h-11 font-light"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="ci-last" className="text-sm text-primary">
                  Last name
                </Label>
                <Input
                  id="ci-last"
                  value={contact.lastName}
                  onChange={(e) =>
                    setContact({ ...contact, lastName: e.target.value })
                  }
                  className="bg-background rounded-sm h-11 font-light"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="ci-email" className="text-sm text-primary">
                  Email
                </Label>
                <Input
                  id="ci-email"
                  type="email"
                  value={contact.email}
                  onChange={(e) =>
                    setContact({ ...contact, email: e.target.value })
                  }
                  className="bg-background rounded-sm h-11 font-light"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="ci-phone" className="text-sm text-primary">
                  Phone
                </Label>
                <Input
                  id="ci-phone"
                  type="tel"
                  value={contact.phone}
                  onChange={(e) =>
                    setContact({ ...contact, phone: e.target.value })
                  }
                  className="bg-background rounded-sm h-11 font-light"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Section title */}
      <div className="max-w-2xl mx-auto px-6 mb-8">
        <h2 className="font-serif text-2xl md:text-3xl text-primary leading-tight">
          {section.title}
        </h2>
      </div>

      {/* Questions */}
      <div className="max-w-2xl mx-auto px-6 pb-16 space-y-10">
        {section.questions.map((q, qi) => {
          const key = `${step}-${qi}`;
          const val = answers[key] as string | string[] | undefined;

          return (
            <div key={key} className="space-y-4">
              <Label className="text-base text-primary font-normal leading-relaxed">
                {q.label}
              </Label>

              {q.type === "checkbox" && (
                <CheckGroup
                  options={q.options}
                  value={Array.isArray(val) ? val : []}
                  onChange={(v) => setAnswer(key, v)}
                />
              )}

              {q.type === "radio" && (
                <RadioGroupField
                  options={q.options}
                  value={typeof val === "string" ? val : ""}
                  onChange={(v) => setAnswer(key, v)}
                />
              )}

              {q.type === "select" && (
                <SelectField
                  options={q.options}
                  value={typeof val === "string" ? val : ""}
                  onChange={(v) => setAnswer(key, v)}
                />
              )}

              {q.type === "text" && (
                <Input
                  value={typeof val === "string" ? val : ""}
                  onChange={(e) => setAnswer(key, e.target.value)}
                  placeholder={q.placeholder}
                  className="bg-background rounded-sm h-11 font-light"
                />
              )}

              {q.type === "textarea" && (
                <Textarea
                  value={typeof val === "string" ? val : ""}
                  onChange={(e) => setAnswer(key, e.target.value)}
                  placeholder={q.placeholder}
                  className="bg-background rounded-sm font-light min-h-[100px]"
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Nav buttons */}
      <div className="max-w-2xl mx-auto px-6 pb-24">
        <div className="flex items-center justify-between gap-4">
          {step > 0 ? (
            <Button
              variant="ghost"
              onClick={goBack}
              className="text-primary/70 hover:text-primary font-light"
            >
              <ArrowLeft className="w-4 h-4" /> Back
            </Button>
          ) : (
            <span />
          )}

          {step < totalSteps - 1 ? (
            <Button
              onClick={goNext}
              className="h-13 bg-primary hover:bg-primary/90 text-primary-foreground rounded-none px-8 tracking-wide text-base"
            >
              Continue <ArrowRight className="w-4 h-4" />
            </Button>
          ) : (
            <Button
              onClick={handleSubmit}
              className="h-13 bg-primary hover:bg-primary/90 text-primary-foreground rounded-none px-8 tracking-wide text-base"
            >
              Submit Intake <Check className="w-4 h-4" />
            </Button>
          )}
        </div>
      </div>

      {/* Acknowledgment footer */}
      <div className="max-w-2xl mx-auto px-6 pb-16">
        <div className="border border-border/50 bg-card/30 rounded-sm p-6">
          <p className="text-xs text-primary/60 font-light leading-relaxed">
            I understand this consultation is educational and parent-focused and
            does not replace medical care, emergency care, psychotherapy, or a
            comprehensive in-person evaluation. Information shared may identify
            concerns that should be discussed with the child's pediatrician or
            another qualified professional. A recommendation to seek additional
            evaluation is not a diagnosis.
          </p>
        </div>
      </div>
    </div>
  );
}
