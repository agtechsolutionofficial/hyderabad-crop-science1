import { useEffect } from 'react';
export default function useDocumentTitle(title) {
  useEffect(() => { document.title = title ? `${title} | Hyderabad Crop Science` : 'Hyderabad Crop Science Pvt. Ltd.'; }, [title]);
}
