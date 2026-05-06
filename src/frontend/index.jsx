import React, { useState, useEffect } from 'react';
import ForgeReconciler, { Text } from '@forge/react';
import { invoke } from '@forge/bridge';

const App = () => {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    invoke('getIssueDetails')
      .then(setData)
      .catch(err => setError(err.message));
  }, []);

  if (error) return <Text>Lỗi: {error}</Text>;
  if (!data) return <Text>Đang tải...</Text>;

  return (
    <>
      <Text>Hello world!</Text>
      <Text>Tiêu đề: {data.summary}</Text>
      <Text>Trạng thái: {data.status}</Text>
      <Text>Người được giao: {data.assignee}</Text>
    </>
  );
};

ForgeReconciler.render(<App />);
