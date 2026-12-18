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
            name: "Prof. Dr. Satyajit Chakraborty",
            role: "Pro Vice Chancellor",
            photo: "/images/team/Satyajit.avif",
        },
        {
            name: "Prof. Dr. Rajiv Ganguly",
            role: "Dean of Science",
            photo: "/images/team/rajib.avif",
        },
        {
            name: "Prof. Koustov Mondol",
            role: "Faculty Coordinator",
            photo: "/images/team/kml.avif",
        },
        {
            name: "Prof. Dr. Susmita Mukherjee",
            role: "Fest Coordinator",
            photo: "/images/team/smu.avif",
        },
        {
            name: "Subhas Karal",
            role: "Fest Advisor",
            photo: "/images/team/subhasda.avif",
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
        { name: "Subhadeep Mondal", photo: "/images/team/Subhadeep.avif" },
        { name: "Arunava Das", photo: "/images/team/Arunava.avif" },
        { name: "Supriyo Mondal", photo: "/images/team/Chief.avif" },
        { name: "Santi Alu", photo: "/images/team/Santi.avif" },
        { name: "Mahulee Lahiri", photo: "/images/team/Mahul.avif" },
        { name: "Sneha Priya", photo: "/images/team/Sneha.avif" },
        { name: "Oishi Das", photo: "/images/team/Oishi Das.avif" },
        { name: "Surajit Maji", photo: "/images/team/Surajit.avif" },
        { name: "Devi Prasad Chakraborty", photo: "/images/team/Devi Prasad.avif" },
        { name: "Anadir Paul", photo: "/images/team/Anadir.avif" },
        { name: "Piyush Jha", photo: "/images/team/Piyush.avif" },
        { name: "Ritam Dasgupta", photo: "/images/team/RDG.avif" },
        { name: "Soham Mukherjee", photo: "/images/team/Soham.avif" },
        { name: "Swastika Kundu", photo: "/images/team/Swastika.avif" },
        { name: "Sabyasachi Ganguly", photo: "/images/team/Sabyasachi.avif" },
        { name: "Arnab Das", photo: "/images/team/Arnab.avif" },
        { name: "Shayak Karan", photo: "/images/team/Shayak.avif" },
        { name: "Aniket Adhikari", photo: "/images/team/Aniket.avif" },
        { name: "Argha Saha", photo: "/images/team/Argha.avif" },
        { name: "Dipanjan Dhar", photo: "/images/team/Dipanjan.avif" },
        { name: "Prabuddha Chowdhury", photo: "/images/team/Prabuddha.avif" },
        { name: "Mahargha Saha", photo: "/images/team/Mahargha.avif" },
        { name: "Abhishek Mukherjee", photo: "/images/team/Abhishek.avif" },
        { name: "Siddhartha Chowdhury", photo: "/images/team/Siddhartha.avif" },
        { name: "Indrojeet Nayek", photo: "/images/team/Indrojeet.avif" },
        { name: "Barshan Banerjee", photo: "/images/team/Barshan.avif" },
        { name: "Drisana Bhattacharyya", photo: "/images/team/Drisana.avif" },
        { name: "Shuvam Poddar", photo: "/images/team/Shuvam.avif" },
        { name: "Soham Bera", photo: "/images/team/Sohamb.avif" },
        { name: "Pragya Pal", photo: "/images/team/PragyaP.avif" },
        { name: "Sanjana Biswas", photo: "/images/team/Sanjana.avif" },
        { name: "Praanit Chakraborty", photo: "/images/team/Praanit.avif" },
        { name: "Baidika Mukherjee", photo: "/images/team/Baidika.avif" },
        { name: "Himaghna Dhar", photo: "/images/team/Himaghna.avif" },
        { name: "Pratyusha Bhowmick", photo: "/images/team/Pratyusha.avif" },
        { name: "Purnendu Pal", photo: "/images/team/Purnendu.avif" },
        { name: "Rajdeb Pal", photo: "/images/team/Rajdeb.avif" },
        { name: "Ritocheta Chattopadhyay", photo: "/images/team/Ritocheta.avif" },
        { name: "Rohit Dasgupta", photo: "/images/team/Rohit.avif" },
        { name: "Simran Ghosh", photo: "/images/team/Simran.avif" },
        { name: "Souharda Seal", photo: "/images/team/Souharda.avif" },
        { name: "Anurag Roy", photo: "/images/team/Anurag.avif" },
        { name: "Bappaditya Kuilya", photo: "/images/team/Bappadittyo.avif" },
    ] as FamilyMember[],
};

/** Total number of family members listed on the page (patrons excluded). */
export const familyMemberCount = familyData.members.length;
