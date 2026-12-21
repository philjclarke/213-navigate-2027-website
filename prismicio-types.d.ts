import type * as prismic from "@prismicio/client";

type Simplify<T> = { [KeyType in keyof T]: T[KeyType] };


type PickContentRelationshipFieldData<
	TRelationship extends prismic.CustomTypeModelFetchCustomTypeLevel1 | prismic.CustomTypeModelFetchCustomTypeLevel2 | prismic.CustomTypeModelFetchGroupLevel1 | prismic.CustomTypeModelFetchGroupLevel2,
	TData extends Record<string, prismic.AnyRegularField | prismic.GroupField | prismic.NestedGroupField | prismic.SliceZone>,
	TLang extends string
> = |
	// Content relationship fields
	{
		[TSubRelationship in Extract<
			TRelationship["fields"][number], prismic.CustomTypeModelFetchContentRelationshipLevel1
		> as TSubRelationship["id"]]:
			ContentRelationshipFieldWithData<TSubRelationship["customtypes"], TLang>;
	} &
	// Group
	{
		[TGroup in Extract<
			TRelationship["fields"][number], prismic.CustomTypeModelFetchGroupLevel1 | prismic.CustomTypeModelFetchGroupLevel2
		> as TGroup["id"]]:
			TData[TGroup["id"]] extends prismic.GroupField<infer TGroupData>
				? prismic.GroupField<PickContentRelationshipFieldData<TGroup, TGroupData, TLang>>
				: never
	} &
	// Other fields
	{
		[TFieldKey in Extract<TRelationship["fields"][number], string>]:
			TFieldKey extends keyof TData ? TData[TFieldKey] : never;
	};

type ContentRelationshipFieldWithData<
	TCustomType extends readonly (prismic.CustomTypeModelFetchCustomTypeLevel1 | string)[] | readonly (prismic.CustomTypeModelFetchCustomTypeLevel2 | string)[],
	TLang extends string = string
> = {
	[ID in Exclude<TCustomType[number], string>["id"]]:
		prismic.ContentRelationshipField<
			ID,
			TLang,
			PickContentRelationshipFieldData<
				Extract<TCustomType[number], { id: ID }>,
				Extract<prismic.Content.AllDocumentTypes, { type: ID }>["data"],
				TLang
			>
		>
}[Exclude<TCustomType[number], string>["id"]];

/**
 * Item in *Article → Sources*
 */
export interface ArticleDocumentDataSourcesItem {
	/**
	 * Source field in *Article → Sources*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: article.sources[].link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

type ArticleDocumentDataSlicesSlice = TextSlice | FigureSlice | CallToActionSlice

/**
 * Content for Article documents
 */
interface ArticleDocumentData {
	/**
	 * Title field in *Article*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: article.title
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Standfirst field in *Article*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: article.standfirst
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	standfirst: prismic.RichTextField;
	
	/**
	 * Category field in *Article*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **API ID Path**: article.category
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	category: prismic.SelectField<"Compliance" | "Schools" | "Local authorities" | "Progression">;
	
	/**
	 * Jurisdiction field in *Article*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **API ID Path**: article.jurisdiction
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	jurisdiction: prismic.SelectField<"UK-wide" | "England" | "Scotland" | "Wales" | "Northern Ireland">;
	
	/**
	 * Published field in *Article*
	 *
	 * - **Field Type**: Date
	 * - **Placeholder**: *None*
	 * - **API ID Path**: article.published
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/date
	 */
	published: prismic.DateField;
	
	/**
	 * Updated field in *Article*
	 *
	 * - **Field Type**: Date
	 * - **Placeholder**: *None*
	 * - **API ID Path**: article.updated
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/date
	 */
	updated: prismic.DateField;
	
	/**
	 * Author field in *Article*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: article.author
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	author: ContentRelationshipFieldWithData<[{"fields":["name","role","portrait"],"id":"person"}]>;
	
	/**
	 * Review status field in *Article*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: Current
	 * - **API ID Path**: article.review_status
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	review_status: prismic.SelectField<"Current" | "Under review" | "Historical", "filled">;
	
	/**
	 * Last reviewed field in *Article*
	 *
	 * - **Field Type**: Date
	 * - **Placeholder**: *None*
	 * - **API ID Path**: article.reviewed
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/date
	 */
	reviewed: prismic.DateField;
	
	/**
	 * Historical note field in *Article*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Shown when the review status is Historical
	 * - **API ID Path**: article.historical_note
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	historical_note: prismic.KeyTextField;
	
	/**
	 * Image (3:2, with a 4:5 portrait crop) field in *Article*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: article.image
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<"portrait">;
	
	/**
	 * Photo brief field in *Article*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: The photo this needs, shown until one is added
	 * - **API ID Path**: article.photo_brief
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	photo_brief: prismic.KeyTextField;
	
	/**
	 * Sources field in *Article*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: article.sources[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	sources: prismic.GroupField<Simplify<ArticleDocumentDataSourcesItem>>;
	
	/**
	 * Slice Zone field in *Article*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: article.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<ArticleDocumentDataSlicesSlice>;/**
	 * Meta Title field in *Article*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: article.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Article*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: article.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Article*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: article.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
}

/**
 * Article document from Prismic
 *
 * - **API ID**: `article`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type ArticleDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<ArticleDocumentData>, "article", Lang>;

/**
 * Item in *Assessment → Questions (asked in this order: the common ones, then the setting's)*
 */
export interface AssessmentDocumentDataQuestionsItem {
	/**
	 * Asked of field in *Assessment → Questions (asked in this order: the common ones, then the setting's)*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: Every setting
	 * - **API ID Path**: assessment.questions[].setting
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	setting: prismic.SelectField<"Every setting" | "College" | "School" | "Council", "filled">;
	
	/**
	 * Question field in *Assessment → Questions (asked in this order: the common ones, then the setting's)*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: assessment.questions[].question
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	question: prismic.KeyTextField;
	
	/**
	 * Action for a weak answer field in *Assessment → Questions (asked in this order: the common ones, then the setting's)*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: assessment.questions[].action
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	action: prismic.KeyTextField;
	
	/**
	 * Always list this action first when the answer is weak (access controls, pre-start checks) field in *Assessment → Questions (asked in this order: the common ones, then the setting's)*
	 *
	 * - **Field Type**: Boolean
	 * - **Placeholder**: *None*
	 * - **Default Value**: false
	 * - **API ID Path**: assessment.questions[].elevate
	 * - **Documentation**: https://prismic.io/docs/fields/boolean
	 */
	elevate: prismic.BooleanField;
}

/**
 * Content for Assessment documents
 */
interface AssessmentDocumentData {
	/**
	 * Heading field in *Assessment*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: assessment.title
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Introduction field in *Assessment*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: assessment.intro
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	intro: prismic.RichTextField;
	
	/**
	 * Version (change it whenever a question, action or option changes; it appears on every result) field in *Assessment*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: assessment.version
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	version: prismic.KeyTextField;
	
	/**
	 * Questions (asked in this order: the common ones, then the setting's) field in *Assessment*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: assessment.questions[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	questions: prismic.GroupField<Simplify<AssessmentDocumentDataQuestionsItem>>;/**
	 * Meta Title field in *Assessment*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: assessment.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Assessment*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: assessment.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Assessment*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: assessment.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
}

/**
 * Assessment document from Prismic
 *
 * - **API ID**: `assessment`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type AssessmentDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<AssessmentDocumentData>, "assessment", Lang>;

type CampaignDocumentDataSlicesSlice = TextSlice | SampleTaskSlice | OutcomesSlice | StepsSlice | ProofStripSlice | FigureSlice | FaqListSlice | RelatedLinksSlice | InsightFeedSlice | NamedContactSlice | CallToActionSlice | ResourceCardsSlice | TrainingCalendarSlice

/**
 * Content for Campaign documents
 */
interface CampaignDocumentData {
	/**
	 * Proposition (the page heading) field in *Campaign*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: campaign.title
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Problem (shown under the heading) field in *Campaign*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: campaign.problem
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	problem: prismic.RichTextField;
	
	/**
	 * Worked example field in *Campaign*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: campaign.worked_example
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	worked_example: prismic.RichTextField;
	
	/**
	 * Primary action field in *Campaign*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: Button text and destination
	 * - **API ID Path**: campaign.action
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	action: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Audience hub (sets the colour and the link back) field in *Campaign*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: campaign.hub
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	hub: ContentRelationshipFieldWithData<[{"fields":["audience","audience_name"],"id":"hub"}]>;
	
	/**
	 * Jurisdiction (shown when it isn't UK-wide) field in *Campaign*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: UK-wide
	 * - **API ID Path**: campaign.jurisdiction
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	jurisdiction: prismic.SelectField<"UK-wide" | "England" | "Scotland" | "Wales" | "Northern Ireland" | "International">;
	
	/**
	 * Campaign key (for reporting; leave empty to use the UID) field in *Campaign*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: campaign.campaign_key
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	campaign_key: prismic.KeyTextField;
	
	/**
	 * Launch date (hidden before this) field in *Campaign*
	 *
	 * - **Field Type**: Date
	 * - **Placeholder**: *None*
	 * - **API ID Path**: campaign.launch
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/date
	 */
	launch: prismic.DateField;
	
	/**
	 * Expiry date (redirects from this date) field in *Campaign*
	 *
	 * - **Field Type**: Date
	 * - **Placeholder**: *None*
	 * - **API ID Path**: campaign.expiry
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/date
	 */
	expiry: prismic.DateField;
	
	/**
	 * After expiry, send visitors to field in *Campaign*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: campaign.fallback
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	fallback: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Slice Zone field in *Campaign*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: campaign.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<CampaignDocumentDataSlicesSlice>;/**
	 * Meta Title field in *Campaign*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: campaign.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Campaign*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: campaign.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Campaign*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: campaign.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
}

/**
 * Campaign document from Prismic
 *
 * - **API ID**: `campaign`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type CampaignDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<CampaignDocumentData>, "campaign", Lang>;

/**
 * Item in *Course → Live sessions (past sessions hide themselves)*
 */
export interface CourseDocumentDataSessionsItem {
	/**
	 * Starts field in *Course → Live sessions (past sessions hide themselves)*
	 *
	 * - **Field Type**: Timestamp
	 * - **Placeholder**: *None*
	 * - **API ID Path**: course.sessions[].start
	 * - **Documentation**: https://prismic.io/docs/fields/timestamp
	 */
	start: prismic.TimestampField;
	
	/**
	 * Time zone field in *Course → Live sessions (past sessions hide themselves)*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: Europe/London
	 * - **API ID Path**: course.sessions[].time_zone
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	time_zone: prismic.SelectField<"Europe/London" | "Europe/Dublin" | "Asia/Dubai" | "Asia/Singapore" | "America/New_York", "filled">;
	
	/**
	 * Places field in *Course → Live sessions (past sessions hide themselves)*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: Places available
	 * - **API ID Path**: course.sessions[].capacity
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	capacity: prismic.SelectField<"Places available" | "Few places left" | "Full", "filled">;
	
	/**
	 * Booking link (hidden when full) field in *Course → Live sessions (past sessions hide themselves)*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: course.sessions[].booking
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	booking: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Content for Course documents
 */
interface CourseDocumentData {
	/**
	 * Course name field in *Course*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: course.title
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Duration (minutes) field in *Course*
	 *
	 * - **Field Type**: Number
	 * - **Placeholder**: *None*
	 * - **API ID Path**: course.duration
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/number
	 */
	duration: prismic.NumberField;
	
	/**
	 * Summary (one sentence, shown on the Academy page) field in *Course*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: course.summary
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	summary: prismic.RichTextField;
	
	/**
	 * More about the course (optional) field in *Course*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: course.description
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	description: prismic.RichTextField;
	
	/**
	 * Order on the Academy page (lowest first) field in *Course*
	 *
	 * - **Field Type**: Number
	 * - **Placeholder**: *None*
	 * - **API ID Path**: course.position
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/number
	 */
	position: prismic.NumberField;
	
	/**
	 * Who can join field in *Course*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: Open to everyone
	 * - **API ID Path**: course.access_level
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	access_level: prismic.SelectField<"Open to everyone" | "Navigate customers", "filled">;
	
	/**
	 * Live sessions (past sessions hide themselves) field in *Course*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: course.sessions[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	sessions: prismic.GroupField<Simplify<CourseDocumentDataSessionsItem>>;
	
	/**
	 * Recording field in *Course*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: course.recording
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	recording: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * The recording has captions field in *Course*
	 *
	 * - **Field Type**: Boolean
	 * - **Placeholder**: *None*
	 * - **Default Value**: false
	 * - **API ID Path**: course.recording_captions
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/boolean
	 */
	recording_captions: prismic.BooleanField;
	
	/**
	 * Transcript field in *Course*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: course.transcript
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	transcript: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;/**
	 * Meta Title field in *Course*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: course.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Course*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: course.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Course*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: course.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
}

/**
 * Course document from Prismic
 *
 * - **API ID**: `course`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type CourseDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<CourseDocumentData>, "course", Lang>;

type HubDocumentDataSlicesSlice = HeroSlice | TextSlice | SampleTaskSlice | RelatedLinksSlice | FaqListSlice | OutcomesSlice | ProofStripSlice | NamedContactSlice | StepsSlice | CallToActionSlice | FigureSlice | InsightFeedSlice | ResourceCardsSlice | TrainingCalendarSlice | TeamGridSlice

/**
 * Item in *Hub → Local menu*
 */
export interface HubDocumentDataLocalMenuItem {
	/**
	 * Link field in *Hub → Local menu*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hub.local_menu[].link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Content for Hub documents
 */
interface HubDocumentData {
	/**
	 * Slice Zone field in *Hub*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hub.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<HubDocumentDataSlicesSlice>;
	
	/**
	 * Audience field in *Hub*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hub.audience
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	audience: prismic.SelectField<"colleges" | "schools" | "councils">;
	
	/**
	 * Audience name (shown above local links) field in *Hub*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: FE colleges
	 * - **API ID Path**: hub.audience_name
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	audience_name: prismic.KeyTextField;
	
	/**
	 * Local menu field in *Hub*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hub.local_menu[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	local_menu: prismic.GroupField<Simplify<HubDocumentDataLocalMenuItem>>;
	
	/**
	 * Default action (shown in the local menu) field in *Hub*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hub.primary_action
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	primary_action: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;/**
	 * Meta Title field in *Hub*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: hub.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Hub*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: hub.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Hub*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hub.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
}

/**
 * Hub document from Prismic
 *
 * - **API ID**: `hub`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type HubDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<HubDocumentData>, "hub", Lang>;

type PageDocumentDataSlicesSlice = HeroSlice | TextSlice | AudienceChoiceSlice | RelatedLinksSlice | FaqListSlice | OutcomesSlice | ProofStripSlice | NamedContactSlice | StepsSlice | CallToActionSlice | FigureSlice | SampleTaskSlice | InsightFeedSlice | ResourceCardsSlice | TrainingCalendarSlice | TeamGridSlice

/**
 * Content for Page documents
 */
interface PageDocumentData {
	/**
	 * Navigation label field in *Page*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Short name for breadcrumbs and links, e.g. Industry placements
	 * - **API ID Path**: page.nav_label
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	nav_label: prismic.KeyTextField;
	
	/**
	 * Audience hub field in *Page*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: page.hub
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	hub: ContentRelationshipFieldWithData<[{"fields":["audience","audience_name"],"id":"hub"}]>;
	
	/**
	 * Parent page field in *Page*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: page.parent
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	parent: ContentRelationshipFieldWithData<[{"fields":["nav_label"],"id":"page"}]>;
	
	/**
	 * Slice Zone field in *Page*
	 *
	 * - **Field Type**: Slice Zone
	 * - **Placeholder**: *None*
	 * - **API ID Path**: page.slices[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/slices
	 */
	slices: prismic.SliceZone<PageDocumentDataSlicesSlice>;/**
	 * Meta Title field in *Page*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: page.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Page*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: page.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Page*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: page.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
}

/**
 * Page document from Prismic
 *
 * - **API ID**: `page`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type PageDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<PageDocumentData>, "page", Lang>;

/**
 * Content for Person documents
 */
interface PersonDocumentData {
	/**
	 * Name field in *Person*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: person.name
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	name: prismic.KeyTextField;
	
	/**
	 * Role field in *Person*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: person.role
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	role: prismic.KeyTextField;
	
	/**
	 * Portrait (4:5) field in *Person*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: person.portrait
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	portrait: prismic.ImageField<never>;
	
	/**
	 * Bio field in *Person*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: person.bio
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	bio: prismic.RichTextField;
	
	/**
	 * Contact link (email, booking page or profile) field in *Person*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: person.contact
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	contact: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Person document from Prismic
 *
 * - **API ID**: `person`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type PersonDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<PersonDocumentData>, "person", Lang>;

/**
 * Content for Policy documents
 */
interface PolicyDocumentData {
	/**
	 * Title field in *Policy*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: policy.title
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Notice above the text (for example, that this is a dated record awaiting review) field in *Policy*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: policy.notice
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	notice: prismic.KeyTextField;
	
	/**
	 * Jurisdiction field in *Policy*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: United Kingdom
	 * - **API ID Path**: policy.jurisdiction
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	jurisdiction: prismic.SelectField<"United Kingdom" | "England" | "Scotland" | "Wales" | "Northern Ireland" | "International", "filled">;
	
	/**
	 * Policy owner (role) field in *Policy*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: policy.owner
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	owner: prismic.KeyTextField;
	
	/**
	 * In effect from field in *Policy*
	 *
	 * - **Field Type**: Date
	 * - **Placeholder**: *None*
	 * - **API ID Path**: policy.effective_from
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/date
	 */
	effective_from: prismic.DateField;
	
	/**
	 * In effect until (leave empty while current) field in *Policy*
	 *
	 * - **Field Type**: Date
	 * - **Placeholder**: *None*
	 * - **API ID Path**: policy.effective_to
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/date
	 */
	effective_to: prismic.DateField;
	
	/**
	 * Approved text field in *Policy*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: policy.body
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Authoritative source field in *Policy*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: policy.source
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	source: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Previous version field in *Policy*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: policy.previous_version
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	previous_version: prismic.ContentRelationshipField<"policy">;/**
	 * Meta Title field in *Policy*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: policy.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Policy*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: policy.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Policy*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: policy.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
}

/**
 * Policy document from Prismic
 *
 * - **API ID**: `policy`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type PolicyDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<PolicyDocumentData>, "policy", Lang>;

/**
 * Item in *Resource → Related insights*
 */
export interface ResourceDocumentDataRelatedInsightsItem {
	/**
	 * Article field in *Resource → Related insights*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: resource.related_insights[].article
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	article: prismic.ContentRelationshipField<"article">;
}

/**
 * Content for Resource documents
 */
interface ResourceDocumentData {
	/**
	 * Title field in *Resource*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: resource.title
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	title: prismic.RichTextField;
	
	/**
	 * Summary (shown under the title and on cards) field in *Resource*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: resource.summary
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	summary: prismic.RichTextField;
	
	/**
	 * Format field in *Resource*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: Field guide
	 * - **API ID Path**: resource.format
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	format: prismic.SelectField<"Field guide" | "Checklist" | "Report" | "Research", "filled">;
	
	/**
	 * Audience hub (sets the colour) field in *Resource*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: resource.hub
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	hub: ContentRelationshipFieldWithData<[{"id":"hub","fields":["audience","audience_name"]}]>;
	
	/**
	 * Jurisdiction (shown when it isn't UK-wide) field in *Resource*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: UK-wide
	 * - **API ID Path**: resource.jurisdiction
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	jurisdiction: prismic.SelectField<"UK-wide" | "England" | "Scotland" | "Wales" | "Northern Ireland" | "International">;
	
	/**
	 * Body (the accessible HTML version) field in *Resource*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: resource.body
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	body: prismic.RichTextField;
	
	/**
	 * Download (PDF or other file; hidden when empty) field in *Resource*
	 *
	 * - **Field Type**: Link to Media
	 * - **Placeholder**: *None*
	 * - **API ID Path**: resource.download
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/link-to-media
	 */
	download: prismic.LinkToMediaField<prismic.FieldState, never>;
	
	/**
	 * Version field in *Resource*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: resource.version
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	version: prismic.KeyTextField;
	
	/**
	 * Last updated field in *Resource*
	 *
	 * - **Field Type**: Date
	 * - **Placeholder**: *None*
	 * - **API ID Path**: resource.updated
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/date
	 */
	updated: prismic.DateField;
	
	/**
	 * Related insights field in *Resource*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: resource.related_insights[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	related_insights: prismic.GroupField<Simplify<ResourceDocumentDataRelatedInsightsItem>>;/**
	 * Meta Title field in *Resource*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A title of the page used for social media and search engines
	 * - **API ID Path**: resource.meta_title
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_title: prismic.KeyTextField;
	
	/**
	 * Meta Description field in *Resource*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: A brief summary of the page
	 * - **API ID Path**: resource.meta_description
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	meta_description: prismic.KeyTextField;
	
	/**
	 * Meta Image field in *Resource*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: resource.meta_image
	 * - **Tab**: SEO & Metadata
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	meta_image: prismic.ImageField<never>;
}

/**
 * Resource document from Prismic
 *
 * - **API ID**: `resource`
 * - **Repeatable**: `true`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type ResourceDocument<Lang extends string = string> = prismic.PrismicDocumentWithUID<Simplify<ResourceDocumentData>, "resource", Lang>;

/**
 * Item in *Site settings → Audience routes (header and footer)*
 */
export interface SiteSettingsDocumentDataAudienceRoutesItem {
	/**
	 * Audience field in *Site settings → Audience routes (header and footer)*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **API ID Path**: site_settings.audience_routes[].audience
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	audience: prismic.SelectField<"colleges" | "schools" | "councils">;
	
	/**
	 * Link (to the hub) field in *Site settings → Audience routes (header and footer)*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: site_settings.audience_routes[].link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Item in *Site settings → Main links (Insights, Academy, About)*
 */
export interface SiteSettingsDocumentDataMainLinksItem {
	/**
	 * Link field in *Site settings → Main links (Insights, Academy, About)*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: site_settings.main_links[].link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Item in *Site settings → Footer links (Trust, Privacy, Cookies, Accessibility, Contact)*
 */
export interface SiteSettingsDocumentDataFooterLinksItem {
	/**
	 * Link field in *Site settings → Footer links (Trust, Privacy, Cookies, Accessibility, Contact)*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: site_settings.footer_links[].link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Content for Site settings documents
 */
interface SiteSettingsDocumentData {
	/**
	 * Audience routes (header and footer) field in *Site settings*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: site_settings.audience_routes[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	audience_routes: prismic.GroupField<Simplify<SiteSettingsDocumentDataAudienceRoutesItem>>;
	
	/**
	 * Main links (Insights, Academy, About) field in *Site settings*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: site_settings.main_links[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	main_links: prismic.GroupField<Simplify<SiteSettingsDocumentDataMainLinksItem>>;
	
	/**
	 * Log in link field in *Site settings*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: site_settings.login_link
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	login_link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Book a demo link (audience is added automatically) field in *Site settings*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: site_settings.demo_link
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	demo_link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Footer links (Trust, Privacy, Cookies, Accessibility, Contact) field in *Site settings*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: site_settings.footer_links[]
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	footer_links: prismic.GroupField<Simplify<SiteSettingsDocumentDataFooterLinksItem>>;
	
	/**
	 * Company details (footer) field in *Site settings*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: site_settings.company_details
	 * - **Tab**: Main
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	company_details: prismic.RichTextField;
}

/**
 * Site settings document from Prismic
 *
 * - **API ID**: `site_settings`
 * - **Repeatable**: `false`
 * - **Documentation**: https://prismic.io/docs/content-modeling
 *
 * @typeParam Lang - Language API ID of the document.
 */
export type SiteSettingsDocument<Lang extends string = string> = prismic.PrismicDocumentWithoutUID<Simplify<SiteSettingsDocumentData>, "site_settings", Lang>;

export type AllDocumentTypes = ArticleDocument | AssessmentDocument | CampaignDocument | CourseDocument | HubDocument | PageDocument | PersonDocument | PolicyDocument | ResourceDocument | SiteSettingsDocument;

/**
 * Item in *AudienceChoice → Default → Primary → Routes*
 */
export interface AudienceChoiceSliceDefaultPrimaryRoutesItem {
	/**
	 * Audience field in *AudienceChoice → Default → Primary → Routes*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **API ID Path**: audience_choice.default.primary.routes[].audience
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	audience: prismic.SelectField<"colleges" | "schools" | "councils">;
	
	/**
	 * Label field in *AudienceChoice → Default → Primary → Routes*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: audience_choice.default.primary.routes[].label
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	label: prismic.KeyTextField;
	
	/**
	 * Description field in *AudienceChoice → Default → Primary → Routes*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: audience_choice.default.primary.routes[].description
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	description: prismic.KeyTextField;
	
	/**
	 * Link field in *AudienceChoice → Default → Primary → Routes*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: audience_choice.default.primary.routes[].link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Image field in *AudienceChoice → Default → Primary → Routes*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: audience_choice.default.primary.routes[].image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Photo brief field in *AudienceChoice → Default → Primary → Routes*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: What the photo should show, until it's supplied
	 * - **API ID Path**: audience_choice.default.primary.routes[].photo_brief
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	photo_brief: prismic.KeyTextField;
}

/**
 * Item in *AudienceChoice → With introduction → Primary → Routes*
 */
export interface AudienceChoiceSliceIntroPrimaryRoutesItem {
	/**
	 * Audience field in *AudienceChoice → With introduction → Primary → Routes*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **API ID Path**: audience_choice.intro.primary.routes[].audience
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	audience: prismic.SelectField<"colleges" | "schools" | "councils">;
	
	/**
	 * Label field in *AudienceChoice → With introduction → Primary → Routes*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: audience_choice.intro.primary.routes[].label
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	label: prismic.KeyTextField;
	
	/**
	 * Description field in *AudienceChoice → With introduction → Primary → Routes*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: audience_choice.intro.primary.routes[].description
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	description: prismic.KeyTextField;
	
	/**
	 * Link field in *AudienceChoice → With introduction → Primary → Routes*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: audience_choice.intro.primary.routes[].link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Image field in *AudienceChoice → With introduction → Primary → Routes*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: audience_choice.intro.primary.routes[].image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Photo brief field in *AudienceChoice → With introduction → Primary → Routes*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: What the photo should show, until it's supplied
	 * - **API ID Path**: audience_choice.intro.primary.routes[].photo_brief
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	photo_brief: prismic.KeyTextField;
}

/**
 * Primary content in *AudienceChoice → Default → Primary*
 */
export interface AudienceChoiceSliceDefaultPrimary {
	/**
	 * Heading (for screen readers) field in *AudienceChoice → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Choose your route
	 * - **API ID Path**: audience_choice.default.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	heading: prismic.KeyTextField;
	
	/**
	 * Routes field in *AudienceChoice → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: audience_choice.default.primary.routes[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	routes: prismic.GroupField<Simplify<AudienceChoiceSliceDefaultPrimaryRoutesItem>>;
}

/**
 * Default variation for AudienceChoice Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type AudienceChoiceSliceDefault = prismic.SharedSliceVariation<"default", Simplify<AudienceChoiceSliceDefaultPrimary>, never>;

/**
 * Primary content in *AudienceChoice → With introduction → Primary*
 */
export interface AudienceChoiceSliceIntroPrimary {
	/**
	 * Heading field in *AudienceChoice → With introduction → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: audience_choice.intro.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Text field in *AudienceChoice → With introduction → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: audience_choice.intro.primary.text
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	text: prismic.RichTextField;
	
	/**
	 * Action field in *AudienceChoice → With introduction → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: audience_choice.intro.primary.action
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	action: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Routes field in *AudienceChoice → With introduction → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: audience_choice.intro.primary.routes[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	routes: prismic.GroupField<Simplify<AudienceChoiceSliceIntroPrimaryRoutesItem>>;
}

/**
 * With introduction variation for AudienceChoice Slice
 *
 * - **API ID**: `intro`
 * - **Description**: An introduction beside the three panels. With a level-one heading it can open the page.
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type AudienceChoiceSliceIntro = prismic.SharedSliceVariation<"intro", Simplify<AudienceChoiceSliceIntroPrimary>, never>;

/**
 * Slice variation for *AudienceChoice*
 */
type AudienceChoiceSliceVariation = AudienceChoiceSliceDefault | AudienceChoiceSliceIntro

/**
 * AudienceChoice Shared Slice
 *
 * - **API ID**: `audience_choice`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type AudienceChoiceSlice = prismic.SharedSlice<"audience_choice", AudienceChoiceSliceVariation>;

/**
 * Primary content in *Call To Action → Default → Primary*
 */
export interface CallToActionSliceDefaultPrimary {
	/**
	 * Heading field in *Call To Action → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: call_to_action.default.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Text field in *Call To Action → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: call_to_action.default.primary.text
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	text: prismic.RichTextField;
	
	/**
	 * Primary action field in *Call To Action → Default → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: call_to_action.default.primary.primary_action
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	primary_action: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Secondary action field in *Call To Action → Default → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: call_to_action.default.primary.secondary_action
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	secondary_action: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Default variation for Call To Action Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type CallToActionSliceDefault = prismic.SharedSliceVariation<"default", Simplify<CallToActionSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Call To Action*
 */
type CallToActionSliceVariation = CallToActionSliceDefault

/**
 * Call To Action Shared Slice
 *
 * - **API ID**: `call_to_action`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type CallToActionSlice = prismic.SharedSlice<"call_to_action", CallToActionSliceVariation>;

/**
 * Item in *FaqList → Default → Primary → Questions*
 */
export interface FaqListSliceDefaultPrimaryItemsItem {
	/**
	 * Question field in *FaqList → Default → Primary → Questions*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: faq_list.default.primary.items[].question
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	question: prismic.KeyTextField;
	
	/**
	 * Answer field in *FaqList → Default → Primary → Questions*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: faq_list.default.primary.items[].answer
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	answer: prismic.RichTextField;
}

/**
 * Primary content in *FaqList → Default → Primary*
 */
export interface FaqListSliceDefaultPrimary {
	/**
	 * Heading field in *FaqList → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: faq_list.default.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Questions field in *FaqList → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: faq_list.default.primary.items[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	items: prismic.GroupField<Simplify<FaqListSliceDefaultPrimaryItemsItem>>;
}

/**
 * Default variation for FaqList Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type FaqListSliceDefault = prismic.SharedSliceVariation<"default", Simplify<FaqListSliceDefaultPrimary>, never>;

/**
 * Slice variation for *FaqList*
 */
type FaqListSliceVariation = FaqListSliceDefault

/**
 * FaqList Shared Slice
 *
 * - **API ID**: `faq_list`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type FaqListSlice = prismic.SharedSlice<"faq_list", FaqListSliceVariation>;

/**
 * Primary content in *Figure → Default → Primary*
 */
export interface FigureSliceDefaultPrimary {
	/**
	 * Image field in *Figure → Default → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: figure.default.primary.image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<"portrait">;
	
	/**
	 * Shape field in *Figure → Default → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **Default Value**: landscape
	 * - **API ID Path**: figure.default.primary.ratio
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	ratio: prismic.SelectField<"landscape" | "portrait" | "interface", "filled">;
	
	/**
	 * Photo brief field in *Figure → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: The photo this needs, shown until one is added
	 * - **API ID Path**: figure.default.primary.photo_brief
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	photo_brief: prismic.KeyTextField;
	
	/**
	 * Caption field in *Figure → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: figure.default.primary.caption
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	caption: prismic.KeyTextField;
}

/**
 * Default variation for Figure Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type FigureSliceDefault = prismic.SharedSliceVariation<"default", Simplify<FigureSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Figure*
 */
type FigureSliceVariation = FigureSliceDefault

/**
 * Figure Shared Slice
 *
 * - **API ID**: `figure`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type FigureSlice = prismic.SharedSlice<"figure", FigureSliceVariation>;

/**
 * Primary content in *Hero → Default → Primary*
 */
export interface HeroSliceDefaultPrimary {
	/**
	 * Eyebrow field in *Hero → Default → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.default.primary.eyebrow
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	eyebrow: prismic.KeyTextField;
	
	/**
	 * Heading field in *Hero → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.default.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Text field in *Hero → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.default.primary.text
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	text: prismic.RichTextField;
	
	/**
	 * Primary Action field in *Hero → Default → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.default.primary.primary_action
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	primary_action: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Secondary Action field in *Hero → Default → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.default.primary.secondary_action
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	secondary_action: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Default variation for Hero Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type HeroSliceDefault = prismic.SharedSliceVariation<"default", Simplify<HeroSliceDefaultPrimary>, never>;

/**
 * Primary content in *Hero → Interface → Primary*
 */
export interface HeroSliceInterfacePrimary {
	/**
	 * Eyebrow field in *Hero → Interface → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.interface.primary.eyebrow
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	eyebrow: prismic.KeyTextField;
	
	/**
	 * Heading field in *Hero → Interface → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.interface.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Text field in *Hero → Interface → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.interface.primary.text
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	text: prismic.RichTextField;
	
	/**
	 * Primary Action field in *Hero → Interface → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.interface.primary.primary_action
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	primary_action: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Secondary Action field in *Hero → Interface → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.interface.primary.secondary_action
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	secondary_action: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Interface crop (16:10) field in *Hero → Interface → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.interface.primary.image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Image brief field in *Hero → Interface → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: The screen this needs, shown until one is added
	 * - **API ID Path**: hero.interface.primary.photo_brief
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	photo_brief: prismic.KeyTextField;
}

/**
 * Interface variation for Hero Slice
 *
 * - **API ID**: `interface`
 * - **Description**: Product page: the problem, then one large interface crop
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type HeroSliceInterface = prismic.SharedSliceVariation<"interface", Simplify<HeroSliceInterfacePrimary>, never>;

/**
 * Primary content in *Hero → Photo → Primary*
 */
export interface HeroSlicePhotoPrimary {
	/**
	 * Eyebrow field in *Hero → Photo → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.photo.primary.eyebrow
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	eyebrow: prismic.KeyTextField;
	
	/**
	 * Heading field in *Hero → Photo → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.photo.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Text field in *Hero → Photo → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.photo.primary.text
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	text: prismic.RichTextField;
	
	/**
	 * Primary Action field in *Hero → Photo → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.photo.primary.primary_action
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	primary_action: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Secondary Action field in *Hero → Photo → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.photo.primary.secondary_action
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	secondary_action: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Photo field in *Hero → Photo → Primary*
	 *
	 * - **Field Type**: Image
	 * - **Placeholder**: *None*
	 * - **API ID Path**: hero.photo.primary.image
	 * - **Documentation**: https://prismic.io/docs/fields/image
	 */
	image: prismic.ImageField<never>;
	
	/**
	 * Photo brief field in *Hero → Photo → Primary*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: What the photo should show, until it's supplied
	 * - **API ID Path**: hero.photo.primary.photo_brief
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	photo_brief: prismic.KeyTextField;
}

/**
 * Photo variation for Hero Slice
 *
 * - **API ID**: `photo`
 * - **Description**: Heading and actions beside a large photograph, for audience hubs.
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type HeroSlicePhoto = prismic.SharedSliceVariation<"photo", Simplify<HeroSlicePhotoPrimary>, never>;

/**
 * Slice variation for *Hero*
 */
type HeroSliceVariation = HeroSliceDefault | HeroSliceInterface | HeroSlicePhoto

/**
 * Hero Shared Slice
 *
 * - **API ID**: `hero`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type HeroSlice = prismic.SharedSlice<"hero", HeroSliceVariation>;

/**
 * Item in *Insight feed → Default → Primary → Pinned articles (shown first)*
 */
export interface InsightFeedSliceDefaultPrimaryPinsItem {
	/**
	 * Article field in *Insight feed → Default → Primary → Pinned articles (shown first)*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: insight_feed.default.primary.pins[].article
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	article: prismic.ContentRelationshipField<"article">;
}

/**
 * Primary content in *Insight feed → Default → Primary*
 */
export interface InsightFeedSliceDefaultPrimary {
	/**
	 * Heading field in *Insight feed → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: insight_feed.default.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Topic field in *Insight feed → Default → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: Any topic
	 * - **API ID Path**: insight_feed.default.primary.category
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	category: prismic.SelectField<"Compliance" | "Schools" | "Local authorities" | "Progression">;
	
	/**
	 * Number of articles field in *Insight feed → Default → Primary*
	 *
	 * - **Field Type**: Number
	 * - **Placeholder**: 3
	 * - **API ID Path**: insight_feed.default.primary.limit
	 * - **Documentation**: https://prismic.io/docs/fields/number
	 */
	limit: prismic.NumberField;
	
	/**
	 * Pinned articles (shown first) field in *Insight feed → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: insight_feed.default.primary.pins[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	pins: prismic.GroupField<Simplify<InsightFeedSliceDefaultPrimaryPinsItem>>;
}

/**
 * Default variation for Insight feed Slice
 *
 * - **API ID**: `default`
 * - **Description**: The latest Insights articles, optionally in one topic, with pinned articles first
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type InsightFeedSliceDefault = prismic.SharedSliceVariation<"default", Simplify<InsightFeedSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Insight feed*
 */
type InsightFeedSliceVariation = InsightFeedSliceDefault

/**
 * Insight feed Shared Slice
 *
 * - **API ID**: `insight_feed`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type InsightFeedSlice = prismic.SharedSlice<"insight_feed", InsightFeedSliceVariation>;

/**
 * Primary content in *Named Contact → Default → Primary*
 */
export interface NamedContactSliceDefaultPrimary {
	/**
	 * Heading field in *Named Contact → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: named_contact.default.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Text field in *Named Contact → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: named_contact.default.primary.text
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	text: prismic.RichTextField;
	
	/**
	 * Person field in *Named Contact → Default → Primary*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: named_contact.default.primary.person
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	person: ContentRelationshipFieldWithData<[{"fields":["name","role","portrait"],"id":"person"}]>;
	
	/**
	 * Action field in *Named Contact → Default → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: named_contact.default.primary.action
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	action: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Default variation for Named Contact Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type NamedContactSliceDefault = prismic.SharedSliceVariation<"default", Simplify<NamedContactSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Named Contact*
 */
type NamedContactSliceVariation = NamedContactSliceDefault

/**
 * Named Contact Shared Slice
 *
 * - **API ID**: `named_contact`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type NamedContactSlice = prismic.SharedSlice<"named_contact", NamedContactSliceVariation>;

/**
 * Item in *Outcomes → Default → Primary → Outcomes*
 */
export interface OutcomesSliceDefaultPrimaryItemsItem {
	/**
	 * Title field in *Outcomes → Default → Primary → Outcomes*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: outcomes.default.primary.items[].title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Text field in *Outcomes → Default → Primary → Outcomes*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: outcomes.default.primary.items[].text
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	text: prismic.RichTextField;
}

/**
 * Primary content in *Outcomes → Default → Primary*
 */
export interface OutcomesSliceDefaultPrimary {
	/**
	 * Heading field in *Outcomes → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: outcomes.default.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Outcomes field in *Outcomes → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: outcomes.default.primary.items[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	items: prismic.GroupField<Simplify<OutcomesSliceDefaultPrimaryItemsItem>>;
}

/**
 * Default variation for Outcomes Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type OutcomesSliceDefault = prismic.SharedSliceVariation<"default", Simplify<OutcomesSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Outcomes*
 */
type OutcomesSliceVariation = OutcomesSliceDefault

/**
 * Outcomes Shared Slice
 *
 * - **API ID**: `outcomes`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type OutcomesSlice = prismic.SharedSlice<"outcomes", OutcomesSliceVariation>;

/**
 * Item in *Proof Strip → Default → Primary → Claims*
 */
export interface ProofStripSliceDefaultPrimaryItemsItem {
	/**
	 * Value field in *Proof Strip → Default → Primary → Claims*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: 250,000+
	 * - **API ID Path**: proof_strip.default.primary.items[].value
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	value: prismic.KeyTextField;
	
	/**
	 * Label field in *Proof Strip → Default → Primary → Claims*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: students
	 * - **API ID Path**: proof_strip.default.primary.items[].label
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	label: prismic.KeyTextField;
	
	/**
	 * Period field in *Proof Strip → Default → Primary → Claims*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: Each year
	 * - **API ID Path**: proof_strip.default.primary.items[].period
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	period: prismic.KeyTextField;
	
	/**
	 * Source (required to show) field in *Proof Strip → Default → Primary → Claims*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: proof_strip.default.primary.items[].source
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	source: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Signed off on (required to show) field in *Proof Strip → Default → Primary → Claims*
	 *
	 * - **Field Type**: Date
	 * - **Placeholder**: *None*
	 * - **API ID Path**: proof_strip.default.primary.items[].as_of
	 * - **Documentation**: https://prismic.io/docs/fields/date
	 */
	as_of: prismic.DateField;
}

/**
 * Primary content in *Proof Strip → Default → Primary*
 */
export interface ProofStripSliceDefaultPrimary {
	/**
	 * Heading field in *Proof Strip → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: proof_strip.default.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Claims field in *Proof Strip → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: proof_strip.default.primary.items[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	items: prismic.GroupField<Simplify<ProofStripSliceDefaultPrimaryItemsItem>>;
}

/**
 * Default variation for Proof Strip Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ProofStripSliceDefault = prismic.SharedSliceVariation<"default", Simplify<ProofStripSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Proof Strip*
 */
type ProofStripSliceVariation = ProofStripSliceDefault

/**
 * Proof Strip Shared Slice
 *
 * - **API ID**: `proof_strip`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ProofStripSlice = prismic.SharedSlice<"proof_strip", ProofStripSliceVariation>;

/**
 * Item in *RelatedLinks → Default → Primary → Links*
 */
export interface RelatedLinksSliceDefaultPrimaryLinksItem {
	/**
	 * Link field in *RelatedLinks → Default → Primary → Links*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: related_links.default.primary.links[].link
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	link: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
	
	/**
	 * Description (optional) field in *RelatedLinks → Default → Primary → Links*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: related_links.default.primary.links[].description
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	description: prismic.KeyTextField;
}

/**
 * Primary content in *RelatedLinks → Default → Primary*
 */
export interface RelatedLinksSliceDefaultPrimary {
	/**
	 * Heading field in *RelatedLinks → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: related_links.default.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Links field in *RelatedLinks → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: related_links.default.primary.links[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	links: prismic.GroupField<Simplify<RelatedLinksSliceDefaultPrimaryLinksItem>>;
}

/**
 * Default variation for RelatedLinks Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type RelatedLinksSliceDefault = prismic.SharedSliceVariation<"default", Simplify<RelatedLinksSliceDefaultPrimary>, never>;

/**
 * Slice variation for *RelatedLinks*
 */
type RelatedLinksSliceVariation = RelatedLinksSliceDefault

/**
 * RelatedLinks Shared Slice
 *
 * - **API ID**: `related_links`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type RelatedLinksSlice = prismic.SharedSlice<"related_links", RelatedLinksSliceVariation>;

/**
 * Item in *Resource cards → Default → Primary → Resources*
 */
export interface ResourceCardsSliceDefaultPrimaryResourcesItem {
	/**
	 * Resource field in *Resource cards → Default → Primary → Resources*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: resource_cards.default.primary.resources[].resource
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	resource: prismic.ContentRelationshipField<"resource">;
}

/**
 * Primary content in *Resource cards → Default → Primary*
 */
export interface ResourceCardsSliceDefaultPrimary {
	/**
	 * Heading field in *Resource cards → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: resource_cards.default.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Resources field in *Resource cards → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: resource_cards.default.primary.resources[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	resources: prismic.GroupField<Simplify<ResourceCardsSliceDefaultPrimaryResourcesItem>>;
}

/**
 * Default variation for Resource cards Slice
 *
 * - **API ID**: `default`
 * - **Description**: Chosen guides and other resources, each with its format and download
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ResourceCardsSliceDefault = prismic.SharedSliceVariation<"default", Simplify<ResourceCardsSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Resource cards*
 */
type ResourceCardsSliceVariation = ResourceCardsSliceDefault

/**
 * Resource cards Shared Slice
 *
 * - **API ID**: `resource_cards`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type ResourceCardsSlice = prismic.SharedSlice<"resource_cards", ResourceCardsSliceVariation>;

/**
 * Primary content in *SampleTask → Default → Primary*
 */
export interface SampleTaskSliceDefaultPrimary {
	/**
	 * Heading field in *SampleTask → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: sample_task.default.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Text field in *SampleTask → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: sample_task.default.primary.text
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	text: prismic.RichTextField;
	
	/**
	 * Illustrative panel field in *SampleTask → Default → Primary*
	 *
	 * - **Field Type**: Select
	 * - **Placeholder**: *None*
	 * - **API ID Path**: sample_task.default.primary.panel
	 * - **Documentation**: https://prismic.io/docs/fields/select
	 */
	panel: prismic.SelectField<"college_exceptions" | "school_first_placements" | "council_offer_reach" | "placement_audit_trail">;
	
	/**
	 * Action field in *SampleTask → Default → Primary*
	 *
	 * - **Field Type**: Link
	 * - **Placeholder**: *None*
	 * - **API ID Path**: sample_task.default.primary.action
	 * - **Documentation**: https://prismic.io/docs/fields/link
	 */
	action: prismic.LinkField<string, string, unknown, prismic.FieldState, never>;
}

/**
 * Default variation for SampleTask Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type SampleTaskSliceDefault = prismic.SharedSliceVariation<"default", Simplify<SampleTaskSliceDefaultPrimary>, never>;

/**
 * Slice variation for *SampleTask*
 */
type SampleTaskSliceVariation = SampleTaskSliceDefault

/**
 * SampleTask Shared Slice
 *
 * - **API ID**: `sample_task`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type SampleTaskSlice = prismic.SharedSlice<"sample_task", SampleTaskSliceVariation>;

/**
 * Item in *Steps → Default → Primary → Steps*
 */
export interface StepsSliceDefaultPrimaryItemsItem {
	/**
	 * Title field in *Steps → Default → Primary → Steps*
	 *
	 * - **Field Type**: Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: steps.default.primary.items[].title
	 * - **Documentation**: https://prismic.io/docs/fields/text
	 */
	title: prismic.KeyTextField;
	
	/**
	 * Text field in *Steps → Default → Primary → Steps*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: steps.default.primary.items[].text
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	text: prismic.RichTextField;
}

/**
 * Primary content in *Steps → Default → Primary*
 */
export interface StepsSliceDefaultPrimary {
	/**
	 * Heading field in *Steps → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: steps.default.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Intro field in *Steps → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: steps.default.primary.intro
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	intro: prismic.RichTextField;
	
	/**
	 * Steps field in *Steps → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: steps.default.primary.items[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	items: prismic.GroupField<Simplify<StepsSliceDefaultPrimaryItemsItem>>;
}

/**
 * Default variation for Steps Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type StepsSliceDefault = prismic.SharedSliceVariation<"default", Simplify<StepsSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Steps*
 */
type StepsSliceVariation = StepsSliceDefault

/**
 * Steps Shared Slice
 *
 * - **API ID**: `steps`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type StepsSlice = prismic.SharedSlice<"steps", StepsSliceVariation>;

/**
 * Item in *Team grid → Default → Primary → People*
 */
export interface TeamGridSliceDefaultPrimaryPeopleItem {
	/**
	 * Person field in *Team grid → Default → Primary → People*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: team_grid.default.primary.people[].person
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	person: prismic.ContentRelationshipField<"person">;
}

/**
 * Primary content in *Team grid → Default → Primary*
 */
export interface TeamGridSliceDefaultPrimary {
	/**
	 * Heading field in *Team grid → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: team_grid.default.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * People field in *Team grid → Default → Primary*
	 *
	 * - **Field Type**: Group
	 * - **Placeholder**: *None*
	 * - **API ID Path**: team_grid.default.primary.people[]
	 * - **Documentation**: https://prismic.io/docs/fields/repeatable-group
	 */
	people: prismic.GroupField<Simplify<TeamGridSliceDefaultPrimaryPeopleItem>>;
}

/**
 * Default variation for Team grid Slice
 *
 * - **API ID**: `default`
 * - **Description**: Chosen people with role, portrait and contact link
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type TeamGridSliceDefault = prismic.SharedSliceVariation<"default", Simplify<TeamGridSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Team grid*
 */
type TeamGridSliceVariation = TeamGridSliceDefault

/**
 * Team grid Shared Slice
 *
 * - **API ID**: `team_grid`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type TeamGridSlice = prismic.SharedSlice<"team_grid", TeamGridSliceVariation>;

/**
 * Primary content in *Text → Default → Primary*
 */
export interface TextSliceDefaultPrimary {
	/**
	 * Text field in *Text → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: text.default.primary.text
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	text: prismic.RichTextField;
}

/**
 * Default variation for Text Slice
 *
 * - **API ID**: `default`
 * - **Description**: Default
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type TextSliceDefault = prismic.SharedSliceVariation<"default", Simplify<TextSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Text*
 */
type TextSliceVariation = TextSliceDefault

/**
 * Text Shared Slice
 *
 * - **API ID**: `text`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type TextSlice = prismic.SharedSlice<"text", TextSliceVariation>;

/**
 * Primary content in *Training calendar → Default → Primary*
 */
export interface TrainingCalendarSliceDefaultPrimary {
	/**
	 * Heading field in *Training calendar → Default → Primary*
	 *
	 * - **Field Type**: Rich Text
	 * - **Placeholder**: *None*
	 * - **API ID Path**: training_calendar.default.primary.heading
	 * - **Documentation**: https://prismic.io/docs/fields/rich-text
	 */
	heading: prismic.RichTextField;
	
	/**
	 * Only this course (leave empty for all) field in *Training calendar → Default → Primary*
	 *
	 * - **Field Type**: Content Relationship
	 * - **Placeholder**: *None*
	 * - **API ID Path**: training_calendar.default.primary.course
	 * - **Documentation**: https://prismic.io/docs/fields/content-relationship
	 */
	course: prismic.ContentRelationshipField<"course">;
	
	/**
	 * Number of sessions field in *Training calendar → Default → Primary*
	 *
	 * - **Field Type**: Number
	 * - **Placeholder**: 6
	 * - **API ID Path**: training_calendar.default.primary.limit
	 * - **Documentation**: https://prismic.io/docs/fields/number
	 */
	limit: prismic.NumberField;
}

/**
 * Default variation for Training calendar Slice
 *
 * - **API ID**: `default`
 * - **Description**: Upcoming Academy sessions, for every course or one
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type TrainingCalendarSliceDefault = prismic.SharedSliceVariation<"default", Simplify<TrainingCalendarSliceDefaultPrimary>, never>;

/**
 * Slice variation for *Training calendar*
 */
type TrainingCalendarSliceVariation = TrainingCalendarSliceDefault

/**
 * Training calendar Shared Slice
 *
 * - **API ID**: `training_calendar`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type TrainingCalendarSlice = prismic.SharedSlice<"training_calendar", TrainingCalendarSliceVariation>;

declare module "@prismicio/client" {
	interface CreateClient {
		(repositoryNameOrEndpoint: string, options?: prismic.ClientConfig): prismic.Client<AllDocumentTypes>;
	}
	
	interface CreateWriteClient {
		(repositoryNameOrEndpoint: string, options: prismic.WriteClientConfig): prismic.WriteClient<AllDocumentTypes>;
	}
	
	interface CreateMigration {
		(): prismic.Migration<AllDocumentTypes>;
	}
	
	namespace Content {
		export type {
			ArticleDocument,
			ArticleDocumentData,
			ArticleDocumentDataSourcesItem,
			ArticleDocumentDataSlicesSlice,
			AssessmentDocument,
			AssessmentDocumentData,
			AssessmentDocumentDataQuestionsItem,
			CampaignDocument,
			CampaignDocumentData,
			CampaignDocumentDataSlicesSlice,
			CourseDocument,
			CourseDocumentData,
			CourseDocumentDataSessionsItem,
			HubDocument,
			HubDocumentData,
			HubDocumentDataSlicesSlice,
			HubDocumentDataLocalMenuItem,
			PageDocument,
			PageDocumentData,
			PageDocumentDataSlicesSlice,
			PersonDocument,
			PersonDocumentData,
			PolicyDocument,
			PolicyDocumentData,
			ResourceDocument,
			ResourceDocumentData,
			ResourceDocumentDataRelatedInsightsItem,
			SiteSettingsDocument,
			SiteSettingsDocumentData,
			SiteSettingsDocumentDataAudienceRoutesItem,
			SiteSettingsDocumentDataMainLinksItem,
			SiteSettingsDocumentDataFooterLinksItem,
			AllDocumentTypes,
			AudienceChoiceSlice,
			AudienceChoiceSliceDefaultPrimaryRoutesItem,
			AudienceChoiceSliceDefaultPrimary,
			AudienceChoiceSliceIntroPrimaryRoutesItem,
			AudienceChoiceSliceIntroPrimary,
			AudienceChoiceSliceVariation,
			AudienceChoiceSliceDefault,
			AudienceChoiceSliceIntro,
			CallToActionSlice,
			CallToActionSliceDefaultPrimary,
			CallToActionSliceVariation,
			CallToActionSliceDefault,
			FaqListSlice,
			FaqListSliceDefaultPrimaryItemsItem,
			FaqListSliceDefaultPrimary,
			FaqListSliceVariation,
			FaqListSliceDefault,
			FigureSlice,
			FigureSliceDefaultPrimary,
			FigureSliceVariation,
			FigureSliceDefault,
			HeroSlice,
			HeroSliceDefaultPrimary,
			HeroSliceInterfacePrimary,
			HeroSlicePhotoPrimary,
			HeroSliceVariation,
			HeroSliceDefault,
			HeroSliceInterface,
			HeroSlicePhoto,
			InsightFeedSlice,
			InsightFeedSliceDefaultPrimaryPinsItem,
			InsightFeedSliceDefaultPrimary,
			InsightFeedSliceVariation,
			InsightFeedSliceDefault,
			NamedContactSlice,
			NamedContactSliceDefaultPrimary,
			NamedContactSliceVariation,
			NamedContactSliceDefault,
			OutcomesSlice,
			OutcomesSliceDefaultPrimaryItemsItem,
			OutcomesSliceDefaultPrimary,
			OutcomesSliceVariation,
			OutcomesSliceDefault,
			ProofStripSlice,
			ProofStripSliceDefaultPrimaryItemsItem,
			ProofStripSliceDefaultPrimary,
			ProofStripSliceVariation,
			ProofStripSliceDefault,
			RelatedLinksSlice,
			RelatedLinksSliceDefaultPrimaryLinksItem,
			RelatedLinksSliceDefaultPrimary,
			RelatedLinksSliceVariation,
			RelatedLinksSliceDefault,
			ResourceCardsSlice,
			ResourceCardsSliceDefaultPrimaryResourcesItem,
			ResourceCardsSliceDefaultPrimary,
			ResourceCardsSliceVariation,
			ResourceCardsSliceDefault,
			SampleTaskSlice,
			SampleTaskSliceDefaultPrimary,
			SampleTaskSliceVariation,
			SampleTaskSliceDefault,
			StepsSlice,
			StepsSliceDefaultPrimaryItemsItem,
			StepsSliceDefaultPrimary,
			StepsSliceVariation,
			StepsSliceDefault,
			TeamGridSlice,
			TeamGridSliceDefaultPrimaryPeopleItem,
			TeamGridSliceDefaultPrimary,
			TeamGridSliceVariation,
			TeamGridSliceDefault,
			TextSlice,
			TextSliceDefaultPrimary,
			TextSliceVariation,
			TextSliceDefault,
			TrainingCalendarSlice,
			TrainingCalendarSliceDefaultPrimary,
			TrainingCalendarSliceVariation,
			TrainingCalendarSliceDefault
		}
	}
}