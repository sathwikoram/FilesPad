export const SITE_URL = 'https://filespad-h5ru.onrender.com';

export const PAGE_META = {
    home: {
        title: 'FilesPad – Temporary File & Text Sharing Without Signup',
        description:
            'Share files and text between devices without creating an account. Create custom temporary Spaces, set 1–7 day auto-expiry, share via QR code, or add a Lock Pad.',
        robots: 'index, follow',
    },
    dashboard: {
        title: 'Space Workspace – FilesPad',
        robots: 'noindex, nofollow',
    },
    notFound: {
        title: 'Page Not Found – FilesPad',
        robots: 'noindex, nofollow',
    },
};

export const HOW_IT_WORKS_STEPS = [
    {
        title: '1. Create or Join a Space',
        description:
            'Enter a custom Space name to start a new Space or open an existing one across devices—no signup or email required.',
    },
    {
        title: '2. Upload Files or Edit TextPad',
        description:
            'Upload files with a 1 to 7-day auto-delete window, or store notes, links, and code snippets in the built-in TextPad.',
    },
    {
        title: '3. Share via Link or QR Code',
        description:
            'Copy the direct download link or scan the generated QR code to transfer files from your laptop or PC to your phone.',
    },
    {
        title: '4. Optional Lock Pad & Auto-Purge',
        description:
            'Add a secondary Lock Pad code for extra access control, delete individual files anytime, or let expired files purge automatically.',
    },
];

export const FAQ_ITEMS = [
    {
        question: 'Can I share files without creating an account?',
        answer:
            'Yes. FilesPad works without user registration or email sign-up. You create or open a temporary Space directly using a custom Space name.',
    },
    {
        question: 'Can I transfer files from my laptop or PC to my phone?',
        answer:
            'Yes. Upload a file into a Space from your computer and either scan the QR code with your phone or open the same Space name on your mobile browser.',
    },
    {
        question: 'How long are uploaded files stored?',
        answer:
            'When uploading a file, you choose an expiration period between 1 and 7 days. Once expired, files are automatically removed by scheduled cleanup.',
    },
    {
        question: 'Can I share files using a QR code?',
        answer:
            'Yes. FilesPad generates a QR code for uploaded files so another device can scan it and open the download link directly.',
    },
    {
        question: 'Can I share text, links, or code snippets between devices?',
        answer:
            'Yes. Every Space includes a built-in TextPad where you can save, refresh, and edit notes, links, or code snippets across devices.',
    },
    {
        question: 'Can I protect a Space with a secondary passcode?',
        answer:
            'Yes. Inside a Space, you can enable a secondary Lock Pad passcode that is required when signing into that Space.',
    },
];
