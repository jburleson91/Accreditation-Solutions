export type PolicyRecord = {
  id: string;
  agency_id: string;
  file_name: string;
  storage_path: string;
  extracted_text: string;
};

export type StandardStatusRecord = {
  standard_id: string;
  status: 'met' | 'missing';
};
