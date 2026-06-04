import type { Job } from "../types/job";

type JobCardProps = {
  job: Job;
};

export function JobCard({job}: JobCardProps) {
  return (
    <div>
      <h2>{job.title}</h2>
      <p>{job.company}</p>
      <p>{job.status}</p>
      <p>{job.createdAt}</p>
    </div>
  );
}