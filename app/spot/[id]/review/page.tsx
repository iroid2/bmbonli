"use client"

import ReviewPage from "./review-page"

export default function Page({ params }: { params: { id: string } }) {
  return <ReviewPage params={params} />
}
