import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from 'recharts';

function ReportView() {
  const { scheduleId } = useParams();
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchReport = async () => {
      setLoading(true);
      setError('');
      const token = localStorage.getItem('token');

      try {
        const res = await axios.get(`http://localhost:5000/api/reports/${scheduleId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setReport(res.data);
      } catch (err) {
        console.error('Error fetching report:', err);
        setError('Failed to load report.');
      } finally {
        setLoading(false);
      }
    };

    fetchReport();
  }, [scheduleId]);

  if (loading) return <p>Loading report...</p>;
  if (error) return <p className="text-danger">{error}</p>;
  if (!report) return <p>No report found.</p>;

  return (
    <div className="container mt-4">
      <h3>Feedback Report</h3>
      <h5>Final Average: {report.final_average.toFixed(2)}</h5>

      {report.questions.map((q) => {
        const data = [
          { rating: 'Excellent', count: q.rating_counts.Excellent },
          { rating: 'Good', count: q.rating_counts.Good },
          { rating: 'Satisfactory', count: q.rating_counts.Satisfactory },
          { rating: 'Poor', count: q.rating_counts.Poor },
        ];

        return (
          <div key={q.question_id} className="mb-4 card p-3 shadow-sm">
            <h6>{q.question_text}</h6>
            <p>Average Rating: {q.average_rating.toFixed(2)}</p>

            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="rating" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="count" fill="#007bff" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        );
      })}
    </div>
  );
}

export default ReportView;
