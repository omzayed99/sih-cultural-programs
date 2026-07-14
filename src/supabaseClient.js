import { createClient } from "@supabase/supabase-js";

// أنشئ مشروعًا على supabase.com، ثم انسخ القيم التالية من:
// Project Settings > API
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

/*
  أمثلة على الاستدعاءات التي تستبدل الدوال الوهمية في App.jsx:

  // جلب كل الطلبات
  const { data, error } = await supabase.from("program_requests").select("*").order("created_at", { ascending: false });

  // إضافة طلب جديد
  const { data, error } = await supabase.from("program_requests").insert([{ ...formData, status: "جديد" }]);

  // تحديث حالة الطلب
  const { error } = await supabase.from("program_requests").update({ status: newStatus }).eq("id", requestId);

  // إضافة ملاحظة
  const { error } = await supabase.from("committee_notes").insert([{ request_id, member_id, note }]);

  // إضافة تقييم
  const { error } = await supabase.from("evaluations").insert([{ request_id, member_id, total_score, recommendation }]);

  // حفظ القرار النهائي
  const { error } = await supabase.from("decisions").upsert([{ request_id, decision_type, notes, decided_by, decision_date }]);
*/
