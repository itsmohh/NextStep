import { Card, CardContent } from "@/components/ui/card"
import { JobListingForm } from "@/features/jobListings/components/JobListingForm"
import { labels } from "@/lib/labels"

export default function NewJobListingPage() {
  return (
    <div className="max-w-5xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-2">{labels.createNewListing}</h1>
      <p className="text-muted-foreground mb-6">{labels.draftNotice}</p>
      <Card>
        <CardContent>
          <JobListingForm />
        </CardContent>
      </Card>
    </div>
  )
}
