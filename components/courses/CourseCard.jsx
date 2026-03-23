import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Clock, IndianRupee } from 'lucide-react';

export default function CourseCard({ course }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex flex-col overflow-hidden">
      <div className="bg-primary/5 p-6 border-b border-gray-50 flex items-center justify-between">
        <h3 className="text-lg font-bold text-text-primary line-clamp-1" title={course.title}>
          {course.title}
        </h3>
        {course.hasActiveBatch && (
          <span className="bg-success/10 text-success text-xs font-bold px-2 py-1 rounded border border-success/20 ml-2 whitespace-nowrap">
            New Batch
          </span>
        )}
      </div>
      <div className="p-6 flex flex-col flex-1">
        <p className="text-text-muted text-sm mb-4 line-clamp-2">{course.description}</p>
        
        <div className="flex items-center gap-4 mb-6 text-sm font-medium text-gray-700">
          <div className="flex items-center gap-1">
            <Clock size={16} className="text-accent" />
            {course.duration}
          </div>
          {course.fee && (
            <div className="flex items-center gap-1">
              <IndianRupee size={16} className="text-accent" />
              {course.fee}
            </div>
          )}
        </div>

        <div className="mt-auto">
          <Link href={`/courses/${course.slug}`}>
            <Button className="w-full bg-primary hover:bg-primary-dark text-white shadow">
              View Details
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
