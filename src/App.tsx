import { jobsMock } from "./services/jobs"
import { JobCard } from "./components/JobCards"

function App() {
  return (
    <div>
      {jobsMock.map((job) => {
        return <JobCard job={job} key={job.id} />
      })}
    </div>
  )
}

export default App
