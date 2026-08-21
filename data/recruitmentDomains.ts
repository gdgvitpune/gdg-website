export type FieldType = 'text' | 'url' | 'textarea' | 'select' | 'radio'

export interface FieldConfig {
	name: string
	label: string
	type: FieldType
	required: boolean
	options?: string[]
	placeholder?: string
	helperText?: string
}

export interface TaskConfig {
	prompt: string
	submissionFields: FieldConfig[]
}

export type DomainCategory = 'technical' | 'non-technical'

export interface DomainConfig {
	key: string
	label: string
	category: DomainCategory
	domainCode: string
	previousWorkFields: FieldConfig[]
	task: TaskConfig
}

const contributionField: FieldConfig = {
	name: 'contribution',
	label: 'What did you personally build / contribute?',
	type: 'textarea',
	required: true,
	placeholder: 'Describe the parts of the project you personally worked on',
}

const screenshotsField: FieldConfig = {
	name: 'screenshotsLink',
	label: 'Screenshots (Drive/Imgur link)',
	type: 'url',
	required: false,
	placeholder: 'https://drive.google.com/...',
}

export const RECRUITMENT_DOMAINS: DomainConfig[] = [
	{
		key: 'web-development',
		label: 'Web Development',
		category: 'technical',
		domainCode: 'WEB',
		previousWorkFields: [
			{ name: 'projectName', label: 'Project name', type: 'text', required: true },
			{ name: 'description', label: 'Project description', type: 'textarea', required: true },
			{ name: 'techStack', label: 'Tech stack', type: 'text', required: true, placeholder: 'React, Flask, MySQL' },
			{ name: 'githubLink', label: 'GitHub repository', type: 'url', required: true },
			{ name: 'liveDemoLink', label: 'Live deployment', type: 'url', required: false },
			contributionField,
			screenshotsField,
			{ name: 'portfolioLink', label: 'Portfolio URL (optional)', type: 'url', required: false },
		],
		task: {
			prompt: 'Build a small responsive web page and share the link.',
			submissionFields: [
				{ name: 'submissionLink', label: 'GitHub repository', type: 'url', required: true },
				{ name: 'demoLink', label: 'Live demo', type: 'url', required: false },
				{ name: 'explanation', label: 'Short explanation of your approach', type: 'textarea', required: true },
			],
		},
	},
	{
		key: 'app-development',
		label: 'App Development',
		category: 'technical',
		domainCode: 'APP',
		previousWorkFields: [
			{ name: 'projectName', label: 'Project name', type: 'text', required: true },
			{ name: 'description', label: 'Project explanation', type: 'textarea', required: true },
			{ name: 'techStack', label: 'Tech stack', type: 'text', required: true },
			{ name: 'githubLink', label: 'GitHub repository', type: 'url', required: true },
			{ name: 'liveDemoLink', label: 'Demo link', type: 'url', required: false },
			{ name: 'playStoreLink', label: 'Play Store link', type: 'url', required: false },
			{ name: 'apkLink', label: 'APK / demo link', type: 'url', required: false },
			{ name: 'figmaLink', label: 'Figma link (optional)', type: 'url', required: false },
			contributionField,
			screenshotsField,
		],
		task: {
			prompt: 'Build a small mobile UI and share the link.',
			submissionFields: [
				{ name: 'submissionLink', label: 'GitHub repository / Figma', type: 'url', required: true },
				{ name: 'demoLink', label: 'Demo / video', type: 'url', required: false },
				{ name: 'explanation', label: 'Short explanation of your approach', type: 'textarea', required: true },
			],
		},
	},
	{
		key: 'ai-ml',
		label: 'AI/ML',
		category: 'technical',
		domainCode: 'AIML',
		previousWorkFields: [
			{ name: 'projectName', label: 'Project name', type: 'text', required: true },
			{ name: 'problemStatement', label: 'Problem statement', type: 'textarea', required: true },
			{ name: 'approach', label: 'Approach', type: 'textarea', required: true },
			{ name: 'dataset', label: 'Dataset used', type: 'text', required: true },
			{ name: 'modelAlgorithm', label: 'Model / algorithm', type: 'text', required: true },
			{ name: 'techStack', label: 'Tech stack', type: 'text', required: true },
			{ name: 'githubLink', label: 'GitHub repository', type: 'url', required: true },
			{ name: 'demoLink', label: 'Demo', type: 'url', required: false },
			{ name: 'researchLink', label: 'Research paper / blog (optional)', type: 'url', required: false },
			contributionField,
		],
		task: {
			prompt: 'Solve a small ML problem and share your approach.',
			submissionFields: [
				{ name: 'submissionLink', label: 'GitHub repository', type: 'url', required: true },
				{ name: 'demoLink', label: 'Notebook / demo link', type: 'url', required: false },
				{ name: 'explanation', label: 'Short explanation of your approach', type: 'textarea', required: true },
			],
		},
	},
	{
		key: 'cloud',
		label: 'Cloud',
		category: 'technical',
		domainCode: 'CLOUD',
		previousWorkFields: [
			{ name: 'projectName', label: 'Project', type: 'text', required: true },
			{
				name: 'platform',
				label: 'Cloud platform',
				type: 'select',
				required: true,
				options: ['Google Cloud', 'AWS', 'Azure', 'Firebase'],
			},
			{ name: 'servicesUsed', label: 'Services used', type: 'textarea', required: true },
			{ name: 'architectureDiagramLink', label: 'Architecture diagram', type: 'url', required: false },
			{ name: 'githubLink', label: 'GitHub repository', type: 'url', required: true },
			{ name: 'deploymentLink', label: 'Deployment URL', type: 'url', required: false },
			contributionField,
		],
		task: {
			prompt: 'Design a small deployment architecture for a given scenario.',
			submissionFields: [
				{ name: 'submissionLink', label: 'Architecture diagram / doc link', type: 'url', required: true },
				{ name: 'demoLink', label: 'Deployment link (if any)', type: 'url', required: false },
				{ name: 'explanation', label: 'Short explanation of your approach', type: 'textarea', required: true },
			],
		},
	},
	{
		key: 'web3',
		label: 'Web3',
		category: 'technical',
		domainCode: 'WEB3',
		previousWorkFields: [
			{ name: 'projectName', label: 'Project', type: 'text', required: true },
			{ name: 'blockchain', label: 'Blockchain used', type: 'text', required: true },
			{ name: 'smartContractLink', label: 'Smart contract link', type: 'url', required: false },
			{ name: 'githubLink', label: 'GitHub repository', type: 'url', required: true },
			{ name: 'deploymentLink', label: 'Testnet / mainnet deployment', type: 'url', required: false },
			{ name: 'demoLink', label: 'Wallet / dApp demo', type: 'url', required: false },
			{ name: 'techStack', label: 'Tech stack', type: 'text', required: true },
			contributionField,
		],
		task: {
			prompt: 'Create a simple smart contract for a given scenario.',
			submissionFields: [
				{ name: 'submissionLink', label: 'GitHub repository / contract link', type: 'url', required: true },
				{ name: 'demoLink', label: 'Deployment link', type: 'url', required: false },
				{ name: 'explanation', label: 'Short explanation of your approach', type: 'textarea', required: true },
			],
		},
	},
	{
		key: 'pr-outreach',
		label: 'PR & Outreach',
		category: 'non-technical',
		domainCode: 'PR',
		previousWorkFields: [
			{
				name: 'hasPriorExperience',
				label: 'Have you done PR / outreach before?',
				type: 'radio',
				required: true,
				options: ['Yes', 'No'],
			},
			{ name: 'organizationEvent', label: 'Organization / event', type: 'text', required: false },
			{ name: 'role', label: 'Your role', type: 'text', required: false },
			{ name: 'whatYouDid', label: 'What you did', type: 'textarea', required: false },
			{ name: 'campaignResult', label: 'Campaign / result', type: 'text', required: false },
			{ name: 'socialLinks', label: 'Social media links', type: 'text', required: false },
			{
				name: 'creativeProofLink',
				label: 'Creative proof (Instagram post/reel, LinkedIn post, campaign link, Drive folder, video)',
				type: 'url',
				required: false,
			},
		],
		task: {
			prompt: 'Create an event promotion strategy for an upcoming GDGoC event.',
			submissionFields: [
				{ name: 'submissionLink', label: 'Drive / document link', type: 'url', required: true },
				{ name: 'demoLink', label: 'Sample creative (optional)', type: 'url', required: false },
				{ name: 'explanation', label: 'Short explanation of your strategy', type: 'textarea', required: true },
			],
		},
	},
	{
		key: 'sponsorship',
		label: 'Sponsorship',
		category: 'non-technical',
		domainCode: 'SPONSOR',
		previousWorkFields: [
			{ name: 'organizationsWorkedWith', label: 'Organizations / events worked with', type: 'textarea', required: false },
			{ name: 'sponsorsContacted', label: 'Sponsors contacted', type: 'text', required: false },
			{ name: 'sponsorshipAmount', label: 'Sponsorship amount (optional)', type: 'text', required: false },
			{ name: 'brandsApproached', label: 'Brands / companies approached', type: 'text', required: false },
			{ name: 'role', label: 'What was your role?', type: 'textarea', required: false },
			{
				name: 'proofLink',
				label: 'Proof of work (proposal PDF, sponsorship deck, email/campaign screenshot, Drive link, video)',
				type: 'url',
				required: false,
			},
			{
				name: 'approachStrategy',
				label: 'How would you approach a company for GDGoC sponsorship?',
				type: 'textarea',
				required: true,
			},
		],
		task: {
			prompt: 'Prepare a sponsor pitch for GDGoC.',
			submissionFields: [
				{ name: 'submissionLink', label: 'Pitch deck / document link', type: 'url', required: true },
				{ name: 'demoLink', label: 'Video explanation (optional)', type: 'url', required: false },
				{ name: 'explanation', label: 'Short explanation of your pitch', type: 'textarea', required: true },
			],
		},
	},
	{
		key: 'marketing',
		label: 'Marketing',
		category: 'non-technical',
		domainCode: 'MKT',
		previousWorkFields: [
			{
				name: 'hasPriorExperience',
				label: 'Have you worked on marketing campaigns before?',
				type: 'radio',
				required: true,
				options: ['Yes', 'No'],
			},
			{ name: 'campaignsWorkedOn', label: 'Campaigns worked on', type: 'textarea', required: false },
			{ name: 'role', label: 'Your role', type: 'text', required: false },
			{ name: 'result', label: 'Result / impact', type: 'text', required: false },
			{ name: 'portfolioLink', label: 'Portfolio / Drive folder', type: 'url', required: false },
		],
		task: {
			prompt: 'Create a marketing plan for an upcoming GDGoC event.',
			submissionFields: [
				{ name: 'submissionLink', label: 'Drive / document link', type: 'url', required: true },
				{ name: 'demoLink', label: 'Sample creative (optional)', type: 'url', required: false },
				{ name: 'explanation', label: 'Short explanation of your plan', type: 'textarea', required: true },
			],
		},
	},
	{
		key: 'content',
		label: 'Content',
		category: 'non-technical',
		domainCode: 'CONTENT',
		previousWorkFields: [
			{ name: 'instagramPostsLink', label: 'Previous Instagram posts / reels', type: 'url', required: false },
			{ name: 'linkedinPostsLink', label: 'LinkedIn posts', type: 'url', required: false },
			{ name: 'copywritingSamplesLink', label: 'Copywriting samples', type: 'url', required: false },
			{ name: 'blogsLink', label: 'Blogs', type: 'url', required: false },
			{ name: 'scriptsLink', label: 'Scripts', type: 'url', required: false },
			{ name: 'portfolioLink', label: 'Content portfolio / Drive folder', type: 'url', required: false },
		],
		task: {
			prompt: 'Create an Instagram caption for an upcoming GDGoC AI workshop.',
			submissionFields: [
				{ name: 'submissionLink', label: 'Caption / content doc link', type: 'url', required: true },
				{ name: 'explanation', label: 'Short explanation of your creative choices', type: 'textarea', required: true },
			],
		},
	},
	{
		key: 'design',
		label: 'Design',
		category: 'non-technical',
		domainCode: 'DESIGN',
		previousWorkFields: [
			{ name: 'behanceLink', label: 'Behance', type: 'url', required: false },
			{ name: 'dribbbleLink', label: 'Dribbble', type: 'url', required: false },
			{ name: 'figmaLink', label: 'Figma', type: 'url', required: false },
			{ name: 'portfolioLink', label: 'Portfolio website', type: 'url', required: false },
			{
				name: 'bestWorkLink',
				label: "Show us something you designed that you're proud of",
				type: 'url',
				required: true,
				helperText: 'Image, PDF, Figma, Drive folder, or video link',
			},
		],
		task: {
			prompt: 'Design an event poster for an upcoming GDGoC event.',
			submissionFields: [
				{ name: 'submissionLink', label: 'Design file / Drive link', type: 'url', required: true },
				{ name: 'explanation', label: 'Short explanation of your design choices', type: 'textarea', required: true },
			],
		},
	},
	{
		key: 'event-management',
		label: 'Event Management',
		category: 'non-technical',
		domainCode: 'EVENT',
		previousWorkFields: [
			{
				name: 'hasPriorExperience',
				label: 'Have you organized or managed events before?',
				type: 'radio',
				required: true,
				options: ['Yes', 'No'],
			},
			{ name: 'eventsWorkedOn', label: 'Events worked on', type: 'textarea', required: false },
			{ name: 'role', label: 'Your role', type: 'text', required: false },
			{ name: 'result', label: 'Result / scale (attendees, budget managed, etc.)', type: 'text', required: false },
			{ name: 'proofLink', label: 'Proof of work (Drive folder, photos, recap doc)', type: 'url', required: false },
		],
		task: {
			prompt: 'Draft a run-of-show / logistics plan for a 100-person tech event.',
			submissionFields: [
				{ name: 'submissionLink', label: 'Document link', type: 'url', required: true },
				{ name: 'explanation', label: 'Short explanation of your plan', type: 'textarea', required: true },
			],
		},
	},
]

export function getDomainByKey(key: string): DomainConfig | undefined {
	return RECRUITMENT_DOMAINS.find((d) => d.key === key)
}

export const TECHNICAL_DOMAINS = RECRUITMENT_DOMAINS.filter((d) => d.category === 'technical')
export const NON_TECHNICAL_DOMAINS = RECRUITMENT_DOMAINS.filter((d) => d.category === 'non-technical')
