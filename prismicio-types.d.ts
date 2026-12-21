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

type HubDocumentDataSlicesSlice = HeroSlice | TextSlice | SampleTaskSlice | RelatedLinksSlice | FaqListSlice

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

type PageDocumentDataSlicesSlice = HeroSlice | TextSlice | AudienceChoiceSlice | RelatedLinksSlice | FaqListSlice

/**
 * Content for Page documents
 */
interface PageDocumentData {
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

export type AllDocumentTypes = HubDocument | PageDocument | SiteSettingsDocument;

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
 * Slice variation for *AudienceChoice*
 */
type AudienceChoiceSliceVariation = AudienceChoiceSliceDefault

/**
 * AudienceChoice Shared Slice
 *
 * - **API ID**: `audience_choice`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type AudienceChoiceSlice = prismic.SharedSlice<"audience_choice", AudienceChoiceSliceVariation>;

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
 * Slice variation for *Hero*
 */
type HeroSliceVariation = HeroSliceDefault

/**
 * Hero Shared Slice
 *
 * - **API ID**: `hero`
 * - **Description**: *None*
 * - **Documentation**: https://prismic.io/docs/slices
 */
export type HeroSlice = prismic.SharedSlice<"hero", HeroSliceVariation>;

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
	panel: prismic.SelectField<"college_exceptions" | "school_first_placements" | "council_offer_reach">;
	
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
			HubDocument,
			HubDocumentData,
			HubDocumentDataSlicesSlice,
			HubDocumentDataLocalMenuItem,
			PageDocument,
			PageDocumentData,
			PageDocumentDataSlicesSlice,
			SiteSettingsDocument,
			SiteSettingsDocumentData,
			SiteSettingsDocumentDataAudienceRoutesItem,
			SiteSettingsDocumentDataMainLinksItem,
			SiteSettingsDocumentDataFooterLinksItem,
			AllDocumentTypes,
			AudienceChoiceSlice,
			AudienceChoiceSliceDefaultPrimaryRoutesItem,
			AudienceChoiceSliceDefaultPrimary,
			AudienceChoiceSliceVariation,
			AudienceChoiceSliceDefault,
			FaqListSlice,
			FaqListSliceDefaultPrimaryItemsItem,
			FaqListSliceDefaultPrimary,
			FaqListSliceVariation,
			FaqListSliceDefault,
			HeroSlice,
			HeroSliceDefaultPrimary,
			HeroSliceVariation,
			HeroSliceDefault,
			RelatedLinksSlice,
			RelatedLinksSliceDefaultPrimaryLinksItem,
			RelatedLinksSliceDefaultPrimary,
			RelatedLinksSliceVariation,
			RelatedLinksSliceDefault,
			SampleTaskSlice,
			SampleTaskSliceDefaultPrimary,
			SampleTaskSliceVariation,
			SampleTaskSliceDefault,
			TextSlice,
			TextSliceDefaultPrimary,
			TextSliceVariation,
			TextSliceDefault
		}
	}
}