import { baseApi } from "./baseApi";
import type {
  NewsletterSubscribeRequest,
  NewsletterSubscribeResponse,
} from "../../types/newsletter.types";

export const newsletterApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    subscribeNewsletter: builder.mutation<
      NewsletterSubscribeResponse,
      NewsletterSubscribeRequest
    >({
      query: (data) => ({
        url: "/newsletter",
        method: "POST",
        body: data,
      }),
    }),
  }),
});

export const { useSubscribeNewsletterMutation } = newsletterApi;