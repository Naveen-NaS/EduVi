import FeatureAssistance from './_components/FeatureAssistants'
import React from 'react'
import History from './_components/History';
import Feedback from './_components/Feedback';
import Link from 'next/link';

function Dashboard() {
  return (
    <div>
        <div className='mb-6'>
          <Link
            href='/'
            className='inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 text-slate-700 bg-white shadow-sm hover:shadow-md transition hover:-translate-y-0.5 hover:bg-slate-50'
            aria-label='Go back to home'
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>Back to Home</span>
          </Link>
        </div>
        <FeatureAssistance />

        <div className='grid grid-cols-1 md:grid-cols-2 gap-10 mt-20'>
          <History />
          <Feedback />
        </div>
    </div>
  )
}

export default Dashboard;