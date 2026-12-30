import { errors } from '@strapi/utils';

const { ApplicationError } = errors;

async function enforceMaxTwoFeatured(
  data: Record<string, unknown> | undefined,
  where: Record<string, unknown> | undefined
) {
  if (!data || data.featured !== true) return;

  const caseStudyDoc = strapi.documents('api::case-study.case-study' as never);
  const featuredDocs = (await caseStudyDoc.findMany({
    filters: { featured: true } as never,
    fields: ['documentId', 'title'] as never,
  })) as unknown as Array<{ id?: number; documentId?: string; title?: string }>;

  const currentDocId =
    typeof where?.documentId === 'string' ? where.documentId : undefined;
  const currentId = typeof where?.id === 'number' ? where.id : undefined;

  const others = featuredDocs.filter(
    (doc) =>
      (!currentDocId || doc.documentId !== currentDocId) &&
      (!currentId || doc.id !== currentId)
  );

  // Deduplicate by documentId (draft + published rows share documentId)
  const uniqueOthers = Array.from(
    new Map(others.map((d) => [d.documentId || String(d.id), d])).values()
  );

  if (uniqueOthers.length >= 2) {
    const names = uniqueOthers
      .map((d) => d.title || d.documentId || 'Untitled')
      .join(', ');
    throw new ApplicationError(
      `Only 2 Case Studies can be featured at a time. Currently featured: ${names}. Please unfeature one first.`
    );
  }
}

export default {
  async beforeCreate(event: {
    params: { data?: Record<string, unknown>; where?: Record<string, unknown> };
  }) {
    await enforceMaxTwoFeatured(event.params.data, event.params.where);
  },

  async beforeUpdate(event: {
    params: { data?: Record<string, unknown>; where?: Record<string, unknown> };
  }) {
    await enforceMaxTwoFeatured(event.params.data, event.params.where);
  },
};
