type Work = {
	start: string;
	end?: string;
	title: string;
	business?: string;
	business_href?: string;
	description: string[];
};

export const work_history: Work[] = [
	{
		start: 'April 2023',
		title: 'Senior Software Engineer & Software Engineer',
		business: 'Canva',
		business_href: 'https://www.canva.com',
		description: [
			'I am building features which use AI generated HTML within Canva designs.',
			'This requires working across the whole stack to build AI tools, and contribute to backend and frontend services; plus aligning with the broader Canva AI experience across product, UI and technical requirements.',
			'I previously worked in another team, which was enabling the use of Canva while offline.',
		],
	},
	{
		start: 'October 2021',
		end: 'March 2023',
		title: 'Software Engineer',
		business: 'Functionly',
		business_href: 'https://www.functionly.com',
		description: [
			'I was a fullstack software engineer at Functionly, developing a web application that helps businesses to optimise their organisational structure.',
			'In the role, I led new feature planning and releases, drove innovation, shaped architecture, and conducted rigorous testing.',
			'In order to give back to the Svelte community I also worked in my own time to create a handful of patch contributions back into the Svelte ecosystem.',
		],
	},
	{
		start: 'February 2021',
		end: 'October 2021',
		title: 'Software Developer & travelling',
		description: [
			'I worked as a freelance Typescript Dev while travelling around east coast Australia living in our van 🚚.',
		],
	},
	{
		start: 'January 2020',
		end: 'February 2021',
		title: 'Software Developer',
		business: 'Sportility',
		description: [
			'I worked as a software developer with an organised sports team uniforms/gear startup.',
			'We managed a customer facing React application, which enabled customers to 3d design their uniforms, share, purchase and plan their seasons; and an internal dashboard which was used to manage leads, sales, operations, customer service, financial reporting, and most of the remaining business process.',
		],
	},
	{
		start: 'September 2019',
		end: 'January 2020',
		title: 'Student - Software Development',
		business: 'General Assembly',
		description: [],
	},
	{
		start: 'November 2017',
		end: 'September 2019',
		title: 'Account Manager',
		business: 'Hewlett Packard Enterprise',
		business_href: 'https://www.hpe.com',
		description: [],
	},
	{
		start: 'October 2016',
		end: 'November 2017',
		title: 'Backpacker',
		description: [
			'🎒🌏',
			'Travelled through Asia, Europe and a little bit of USA.',
		],
	},
	{
		start: 'September 2013',
		end: 'October 2016',
		title: 'Partner Account Manager & Partner Enablement',
		business: 'Cisco',
		business_href: 'https://www.cisco.com',
		description: [
			'Partner Account Manager: March 2015 - October 2016',
			'Partner Enablement: September 2013 - March 2015',
		],
	},
];
