import { z } from 'zod'
import { RECRUITMENT_DOMAINS, getDomainByKey, type FieldConfig } from '@/data/recruitmentDomains'

const urlOrEmpty = z
	.string()
	.trim()
	.refine((v) => v === '' || /^https?:\/\/.+/i.test(v), { message: 'Must be a valid URL starting with http(s)://' })

export const basicInfoSchema = z.object({
	fullName: z.string().trim().min(2, 'Full name is required'),
	collegeEmail: z.string().trim().email('Must be a valid email'),
	phone: z
		.string()
		.trim()
		.regex(/^\+?[0-9]{10,13}$/, 'Must be a valid phone number'),
	year: z.enum(['1st', '2nd', '3rd', '4th']),
	branch: z.string().trim().min(1, 'Branch is required'),
	github: urlOrEmpty.optional().default(''),
	linkedin: urlOrEmpty.optional().default(''),
	portfolio: urlOrEmpty.optional().default(''),
})

export type BasicInfo = z.infer<typeof basicInfoSchema>

const domainKeys = RECRUITMENT_DOMAINS.map((d) => d.key) as [string, ...string[]]

export const domainSelectionSchema = z.object({
	primaryDomain: z.enum(domainKeys),
	secondaryDomain: z.enum(domainKeys).optional().nullable(),
})

function fieldToZod(field: FieldConfig): z.ZodType<string> {
	if (field.required) {
		return field.type === 'url'
			? z.string().trim().refine((v) => /^https?:\/\/.+/i.test(v), { message: 'Must be a valid URL starting with http(s)://' })
			: z.string().trim().min(1, `${field.label} is required`)
	}

	const optionalSchema = field.type === 'url' ? urlOrEmpty : z.string().trim()
	return optionalSchema.optional().default('')
}

export function buildDynamicSchema(fields: FieldConfig[]) {
	const shape: Record<string, z.ZodType<string>> = {}
	for (const field of fields) {
		shape[field.name] = fieldToZod(field)
	}
	return z.object(shape)
}

export function validateApplication(input: {
	basicInfo: unknown
	primaryDomain: unknown
	secondaryDomain: unknown
	domainData: unknown
	task: unknown
}) {
	const basicInfoResult = basicInfoSchema.safeParse(input.basicInfo)
	const domainSelectionResult = domainSelectionSchema.safeParse({
		primaryDomain: input.primaryDomain,
		secondaryDomain: input.secondaryDomain,
	})

	if (!basicInfoResult.success || !domainSelectionResult.success) {
		return {
			success: false as const,
			error: 'Invalid basic information or domain selection.',
			issues: [...(basicInfoResult.success ? [] : basicInfoResult.error.issues), ...(domainSelectionResult.success ? [] : domainSelectionResult.error.issues)],
		}
	}

	const domain = getDomainByKey(domainSelectionResult.data.primaryDomain)
	if (!domain) {
		return { success: false as const, error: 'Unknown domain selected.', issues: [] }
	}

	const domainDataResult = buildDynamicSchema(domain.previousWorkFields).safeParse(input.domainData)
	const taskResult = buildDynamicSchema(domain.task.submissionFields).safeParse(input.task)

	if (!domainDataResult.success || !taskResult.success) {
		return {
			success: false as const,
			error: 'Invalid domain-specific fields or task submission.',
			issues: [...(domainDataResult.success ? [] : domainDataResult.error.issues), ...(taskResult.success ? [] : taskResult.error.issues)],
		}
	}

	return {
		success: true as const,
		data: {
			basicInfo: basicInfoResult.data,
			primaryDomain: domainSelectionResult.data.primaryDomain,
			secondaryDomain: domainSelectionResult.data.secondaryDomain ?? null,
			domainCode: domain.domainCode,
			domainData: domainDataResult.data,
			task: taskResult.data,
		},
	}
}

export type ValidatedApplication = NonNullable<ReturnType<typeof validateApplication>['data']>
