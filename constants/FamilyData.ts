/**
 * Family page content — single source of truth for every string on the page.
 *
 * The patron roles are carried over from the Jigisha 4.0 family page. Update
 * names and roles here when the final Jigisha 2026 roster is confirmed.
 * Member and patron photos live in `public/images/team/` — set `photo` to the
 * public path (e.g. "/images/team/rajivganguly.jpg") to show a picture; omit
 * it to render the placeholder (initials avatar for members, star for
 * patrons).
 */

export interface FamilyPatron {
    name: string;
    role: string;
    photo?: string;
}

export interface FamilyMember {
    name: string;
    role?: string;
    photo?: string;
}

export const familyData = {
    hero: {
        badge: "Jigisha 2026",
        headingA: "The Pragya",
        headingB: "Family",
        description:
            "Behind every edition of Jigisha stands the Pragya family — the mentors who guide us, the coordinators who steer us, and the quizzers, organisers, designers and developers who build the festival question by question.",
        memberCountLabel: "Members Strong",
    },

    patronsSection: {
        headingA: "Patronage",
        headingB: "& Guidance",
        description:
            "The guidance that keeps the Pragya family and Jigisha on course, year after year.",
    },

    patrons: [
        {
            name: "Prof. Dr. Rajiv Ganguly",
            role: "Dean of Science",
            photo: "/images/team/",
        },
        {
            name: "Prof. Koustov Mondol",
            role: "Faculty Coordinator",
            photo: "/images/team/",
        },
        {
            name: "Prof. Dr. Susmita Mukherjee",
            role: "Student Coordinator",
            photo: "/images/team/",
        },
        {
            name: "Subhas Karal",
            role: "Fest Advisor",
            photo: "/images/team/",
        },
    ] as FamilyPatron[],

    membersSection: {
        headingA: "Meet The",
        headingB: "Family",
        description:
            "One club, one roster — every member who makes Jigisha happen.",
    },

    /**
     * All club members in one roster, rendered as a single undivided grid.
     * Optional `role` shows a line under the name; optional `photo` points to
     * a file in `public/images/team/`.
     */
    members: [
        { name: "Indrojeet Nayek", photo: "/images/team/"  }, 
        { name: "Barshan Banerjee", photo: "/images/team/"   },
        { name: "Arnab Das" , photo: "/images/team/"  },
        { name: "Baishali Saha", photo: "/images/team/"   },
        { name: "Sabyasachi Ganguly" , photo: "/images/team/"  },
        { name: "Chirag Chakraborty", photo: "/images/team/"   },
        { name: "Sayanta Dutta" , photo: "/images/team/"  },
        { name: "Ayush Mazumdar" , photo: "/images/team/"  },
        { name: "Upen Mukherjee" , photo: "/images/team/"  },
        { name: "Chirag Gupta", photo: "/images/team/"   },
        { name: "Shayak Karan", photo: "/images/team/"   },
        { name: "Aniket Adhikari" , photo: "/images/team/"  },
        { name: "Argha Saha" , photo: "/images/team/"  },
        { name: "Shuvam Poddar", photo: "/images/team/"   },
        { name: "Drisana Bhattacharyya", photo: "/images/team/"   },
        { name: "Soham Bera", photo: "/images/team/"   },
        { name: "Supriya Saha" , photo: "/images/team/"  },
        { name: "Subhadeep Mondal", photo: "/images/team/"   },
        { name: "Arunava Das" , photo: "/images/team/"  },
        { name: "Sneha Priya" , photo: "/images/team/"  },
        { name: "Mahulee Lahiri", photo: "/images/team/Mahulee.avif" },
        { name: "Hamza Sheikh H. Rahman" , photo: "/images/team/"  },
        { name: "Devi Prasad Chakraborty", photo: "/images/team/"   },
        { name: "Jyotirmoy Banerjee", photo: "/images/team/"   },
        { name: "Santi Alu" , photo: "/images/team/"  },
        { name: "Supriyo Mondal", photo: "/images/team/Supriyo.avif" },
        { name: "Piyush Jha" , photo: "/images/team/"  },
        { name: "Soham Mukherjee", photo: "/images/team/"   },
        { name: "Agniva Ray" , photo: "/images/team/"  },
        { name: "Anadir Paul", photo: "/images/team/Anadir.avif" },
        { name: "Oishi Das" , photo: "/images/team/"  },
        { name: "Dipanjan Dhar" , photo: "/images/team/"  },
        { name: "Prabuddha Chowdhury" , photo: "/images/team/"  },
        { name: "Abhranil Poddar" , photo: "/images/team/"  },
        { name: "Ankan Paul" , photo: "/images/team/"  },
        { name: "Soham Chanda", photo: "/images/team/"   },
        { name: "Ayan Santra", photo: "/images/team/"   },
        { name: "Mahargha Saha" , photo: "/images/team/"  },
        { name: "Siddhartha Chowdhury", photo: "/images/team/"  },
        { name: "Abhishek Mukherjee", photo: "/images/team/"   },
        { name: "Swarnabha Mandal" , photo: "/images/team/"  },
        { name: "Jaydeep Mondal" , photo: "/images/team/"  },
        { name: "Biswa Ganguly" , photo: "/images/team/"  },
        { name: "Pranjali Sengupta" , photo: "/images/team/"  },
        { name: "Krishnendu Mukherjee", photo: "/images/team/"   },
        { name: "Pragya Pal" , photo: "/images/team/"  },
        { name: "Srijeeta Dutta" , photo: "/images/team/"  },
        { name: "Adarsha Jash" , photo: "/images/team/"  },
        { name: "Adrija Payin" , photo: "/images/team/"  },
        { name: "Anshika Kumari" , photo: "/images/team/"  },
        { name: "Anustha Debnath" , photo: "/images/team/"  },
        { name: "Anusuya Sarkar", photo: "/images/team/"   },
        { name: "Arghya Paramanik" , photo: "/images/team/"  },
        { name: "Aritra Mustafi" , photo: "/images/team/"  },
        { name: "Hrisikesh Pan" , photo: "/images/team/"  },
        { name: "Isha Roy" , photo: "/images/team/"  },
        { name: "Jisita Dhar" , photo: "/images/team/"  },
        { name: "Navonil Saha" , photo: "/images/team/"  },
        { name: "Nayan Pal" , photo: "/images/team/"  },
        { name: "Nivedita Sen" , photo: "/images/team/"  },
        { name: "Praanit Chakraborty" , photo: "/images/team/"  },
        { name: "Pritam Paul" , photo: "/images/team/"  },
        { name: "Salmoli Kangsabanik" , photo: "/images/team/"  },
        { name: "Sanjana Biswas", photo: "/images/team/"   },
        { name: "Sayan Sengupta" , photo: "/images/team/"  },
        { name: "Soham Das" , photo: "/images/team/"  },
        { name: "Sreeja Saha", photo: "/images/team/"   },
        { name: "Swastika Kundu", photo: "/images/team/"   },
        { name: "Trina Shihi", photo: "/images/team/"  },
        { name: "Sarthak Chakraborty", photo: "/images/team/"   },
        { name: "Oysee Banerjee" , photo: "/images/team/"  },
    ] as FamilyMember[],
};

/** Total number of family members listed on the page (patrons excluded). */
export const familyMemberCount = familyData.members.length;
