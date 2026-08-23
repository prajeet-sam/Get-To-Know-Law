import {
  type Act,
  type Section,
  type Category,
  type SectionCategory,
  type SectionRelationship,
  type Example,
  type SearchFilters,
  type SearchResult,
} from "@/lib/types";

import { ipcSectionsPart1 } from "./sections/ipc-chapter-i-vii";
import { ipcSectionsPart2 } from "./sections/ipc-chapter-viii-xvi";
import { ipcSectionsPart3 } from "./sections/ipc-chapter-xvii-xxiii";
import { bnsSectionsPart1 } from "./sections/bns-chapter-i-ix";
import { bnsSectionsPart2 } from "./sections/bns-chapter-x-xvi";
import { bnsSectionsPart3 } from "./sections/bns-chapter-xvii-xxiii";
import { sectionRelationships as rawRelationships } from "./sections/relationships";
import { examples as rawExamples } from "./sections/examples";

export const acts: Act[] = [
  {
    id: "act-ipc",
    name: "Indian Penal Code",
    short_name: "IPC",
    year: 1860,
    description:
      "The Indian Penal Code (IPC) was the official criminal code of British India and independent India until 2024. It was drafted by the First Law Commission under the chairmanship of Thomas Babington Macaulay and came into force on 1 January 1862.",
    status: "repealed",
    effective_from: "1862-01-01",
    source_url: "https://www.indiacode.nic.in/show-data?actid=AC_CEN_5_23_00061_186045_1523266765688",
    created_at: "2025-01-01T00:00:00.000Z",
    updated_at: "2025-01-01T00:00:00.000Z",
  },
  {
    id: "act-bns",
    name: "Bharatiya Nyaya Sanhita",
    short_name: "BNS",
    year: 2023,
    description:
      "The Bharatiya Nyaya Sanhita (BNS) was enacted to replace the Indian Penal Code. It was passed by the Indian Parliament on 25 December 2023 and received Presidential assent on 25 December 2023. It came into effect on 1 July 2024.",
    status: "active",
    effective_from: "2024-07-01",
    source_url: "https://www.indiacode.nic.in/show-data?actid=AC_CEN_5_23_00061_186045_1523266765688",
    created_at: "2025-01-01T00:00:00.000Z",
    updated_at: "2025-01-01T00:00:00.000Z",
  },
];

export const categories: Category[] = [
  { id: "cat-crimes-persons", name: "Crimes Against Persons", slug: "crimes-against-persons", description: "Offences that involve harm, injury, or threat to the body or liberty of individuals.", icon: "user-x" },
  { id: "cat-crimes-property", name: "Crimes Against Property", slug: "crimes-against-property", description: "Offences involving theft, robbery, cheating, mischief, and other wrongful gains.", icon: "banknote" },
  { id: "cat-crimes-women", name: "Crimes Against Women", slug: "crimes-against-women", description: "Offences specifically targeting women including sexual harassment, voyeurism, stalking, and disrobing.", icon: "shield" },
  { id: "cat-crimes-state", name: "Crimes Against State", slug: "crimes-against-state", description: "Offences against the sovereignty, unity, and integrity of India.", icon: "flag" },
  { id: "cat-crimes-public-order", name: "Crimes Against Public Order", slug: "crimes-against-public-order", description: "Offences relating to unlawful assemblies, rioting, affray, and public tranquillity.", icon: "users" },
  { id: "cat-crimes-documents", name: "Crimes Involving Documents", slug: "crimes-involving-documents", description: "Offences relating to forgery, use of forged documents, and property marks.", icon: "file-text" },
  { id: "cat-crimes-reputation", name: "Crimes Against Reputation", slug: "crimes-against-reputation", description: "Offences of defamation, criminal intimidation, and insult.", icon: "alert-triangle" },
  { id: "cat-cyber-digital", name: "Cyber and Digital Offences", slug: "cyber-digital-offences", description: "Offences involving electronic and digital mediums including counterfeiting currency.", icon: "monitor" },
  { id: "cat-general-provisions", name: "General Provisions", slug: "general-provisions", description: "General provisions relating to punishment, jurisdiction, criminal conspiracy, and attempt.", icon: "book-open" },
];

export const sectionCategories: SectionCategory[] = [
  // ── General provisions ──
  { section_id: "ipc-1", category_id: "cat-general-provisions" },
  { section_id: "ipc-2", category_id: "cat-general-provisions" },
  { section_id: "ipc-3", category_id: "cat-general-provisions" },
  { section_id: "ipc-4", category_id: "cat-general-provisions" },
  { section_id: "ipc-5", category_id: "cat-general-provisions" },
  { section_id: "ipc-6", category_id: "cat-general-provisions" },
  { section_id: "ipc-7", category_id: "cat-general-provisions" },
  { section_id: "ipc-8", category_id: "cat-general-provisions" },
  { section_id: "ipc-9", category_id: "cat-general-provisions" },
  { section_id: "ipc-10", category_id: "cat-general-provisions" },
  { section_id: "ipc-33", category_id: "cat-general-provisions" },
  { section_id: "ipc-34", category_id: "cat-general-provisions" },
  { section_id: "ipc-35", category_id: "cat-general-provisions" },
  { section_id: "ipc-36", category_id: "cat-general-provisions" },
  { section_id: "ipc-37", category_id: "cat-general-provisions" },
  { section_id: "ipc-38", category_id: "cat-general-provisions" },
  { section_id: "ipc-39", category_id: "cat-general-provisions" },
  { section_id: "ipc-40", category_id: "cat-general-provisions" },
  { section_id: "ipc-41", category_id: "cat-general-provisions" },
  { section_id: "ipc-42", category_id: "cat-general-provisions" },
  { section_id: "ipc-43", category_id: "cat-general-provisions" },
  { section_id: "ipc-44", category_id: "cat-general-provisions" },
  { section_id: "ipc-120A", category_id: "cat-general-provisions" },
  { section_id: "ipc-120B", category_id: "cat-general-provisions" },
  { section_id: "ipc-511", category_id: "cat-general-provisions" },
  { section_id: "bns-1", category_id: "cat-general-provisions" },
  { section_id: "bns-2", category_id: "cat-general-provisions" },
  { section_id: "bns-3", category_id: "cat-general-provisions" },
  { section_id: "bns-14", category_id: "cat-general-provisions" },
  { section_id: "bns-15", category_id: "cat-general-provisions" },
  { section_id: "bns-16", category_id: "cat-general-provisions" },
  { section_id: "bns-17", category_id: "cat-general-provisions" },
  { section_id: "bns-18", category_id: "cat-general-provisions" },
  { section_id: "bns-19", category_id: "cat-general-provisions" },
  { section_id: "bns-20", category_id: "cat-general-provisions" },
  { section_id: "bns-61", category_id: "cat-general-provisions" },
  { section_id: "bns-62", category_id: "cat-general-provisions" },
  { section_id: "bns-358", category_id: "cat-general-provisions" },
  // ── Crimes against state ──
  { section_id: "ipc-121", category_id: "cat-crimes-state" },
  { section_id: "ipc-121A", category_id: "cat-crimes-state" },
  { section_id: "ipc-122", category_id: "cat-crimes-state" },
  { section_id: "ipc-123", category_id: "cat-crimes-state" },
  { section_id: "ipc-124A", category_id: "cat-crimes-state" },
  { section_id: "ipc-124B", category_id: "cat-crimes-state" },
  { section_id: "ipc-125", category_id: "cat-crimes-state" },
  { section_id: "ipc-126", category_id: "cat-crimes-state" },
  { section_id: "ipc-127", category_id: "cat-crimes-state" },
  { section_id: "ipc-128", category_id: "cat-crimes-state" },
  { section_id: "ipc-129", category_id: "cat-crimes-state" },
  { section_id: "ipc-130", category_id: "cat-crimes-state" },
  { section_id: "ipc-131", category_id: "cat-crimes-state" },
  { section_id: "ipc-132", category_id: "cat-crimes-state" },
  { section_id: "ipc-133", category_id: "cat-crimes-state" },
  { section_id: "ipc-134", category_id: "cat-crimes-state" },
  { section_id: "ipc-135", category_id: "cat-crimes-state" },
  { section_id: "ipc-136", category_id: "cat-crimes-state" },
  { section_id: "bns-147", category_id: "cat-crimes-state" },
  { section_id: "bns-148", category_id: "cat-crimes-state" },
  { section_id: "bns-149", category_id: "cat-crimes-state" },
  { section_id: "bns-150", category_id: "cat-crimes-state" },
  { section_id: "bns-151", category_id: "cat-crimes-state" },
  { section_id: "bns-152", category_id: "cat-crimes-state" },
  { section_id: "bns-153", category_id: "cat-crimes-state" },
  { section_id: "bns-154", category_id: "cat-crimes-state" },
  { section_id: "bns-155", category_id: "cat-crimes-state" },
  { section_id: "bns-156", category_id: "cat-crimes-state" },
  // ── Public order ──
  { section_id: "ipc-141", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-142", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-143", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-144", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-145", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-146", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-147", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-148", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-149", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-150", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-151", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-152", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-153", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-153A", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-154", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-155", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-156", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-157", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-158", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-159", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-160", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-166", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-166A", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-166B", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-167", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-168", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-169", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-170", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-171", category_id: "cat-crimes-public-order" },
  { section_id: "bns-63", category_id: "cat-crimes-public-order" },
  { section_id: "bns-64", category_id: "cat-crimes-public-order" },
  { section_id: "bns-65", category_id: "cat-crimes-public-order" },
  { section_id: "bns-66", category_id: "cat-crimes-public-order" },
  { section_id: "bns-67", category_id: "cat-crimes-public-order" },
  { section_id: "bns-68", category_id: "cat-crimes-public-order" },
  { section_id: "bns-69", category_id: "cat-crimes-public-order" },
  { section_id: "bns-70", category_id: "cat-crimes-public-order" },
  { section_id: "bns-71", category_id: "cat-crimes-public-order" },
  { section_id: "bns-72", category_id: "cat-crimes-public-order" },
  { section_id: "bns-73", category_id: "cat-crimes-public-order" },
  { section_id: "bns-74", category_id: "cat-crimes-public-order" },
  { section_id: "bns-75", category_id: "cat-crimes-public-order" },
  { section_id: "bns-189", category_id: "cat-crimes-public-order" },
  { section_id: "bns-190", category_id: "cat-crimes-public-order" },
  // ── Offences relating to courts and public servants ──
  { section_id: "ipc-191", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-192", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-193", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-194", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-195", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-195A", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-196", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-197", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-198", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-199", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-200", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-201", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-202", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-203", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-204", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-205", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-206", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-207", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-208", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-209", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-210", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-211", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-212", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-212A", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-213", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-213A", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-214", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-214A", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-215", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-216", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-216A", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-217", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-218", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-219", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-220", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-221", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-222", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-222A", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-223", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-224", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-225", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-225A", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-226", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-227", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-228", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-229", category_id: "cat-crimes-public-order" },
  { section_id: "ipc-229A", category_id: "cat-crimes-public-order" },
  { section_id: "bns-178", category_id: "cat-crimes-public-order" },
  { section_id: "bns-179", category_id: "cat-crimes-public-order" },
  { section_id: "bns-180", category_id: "cat-crimes-public-order" },
  { section_id: "bns-181", category_id: "cat-crimes-public-order" },
  { section_id: "bns-182", category_id: "cat-crimes-public-order" },
  { section_id: "bns-183", category_id: "cat-crimes-public-order" },
  { section_id: "bns-184", category_id: "cat-crimes-public-order" },
  { section_id: "bns-185", category_id: "cat-crimes-public-order" },
  { section_id: "bns-186", category_id: "cat-crimes-public-order" },
  { section_id: "bns-191", category_id: "cat-crimes-public-order" },
  { section_id: "bns-192", category_id: "cat-crimes-public-order" },
  { section_id: "bns-193", category_id: "cat-crimes-public-order" },
  { section_id: "bns-194", category_id: "cat-crimes-public-order" },
  { section_id: "bns-195", category_id: "cat-crimes-public-order" },
  { section_id: "bns-196", category_id: "cat-crimes-public-order" },
  { section_id: "bns-197", category_id: "cat-crimes-public-order" },
  { section_id: "bns-198", category_id: "cat-crimes-public-order" },
  { section_id: "bns-199", category_id: "cat-crimes-public-order" },
  { section_id: "bns-200", category_id: "cat-crimes-public-order" },
  // ── Crimes against persons ──
  { section_id: "ipc-100", category_id: "cat-crimes-persons" },
  { section_id: "ipc-101", category_id: "cat-crimes-persons" },
  { section_id: "ipc-102", category_id: "cat-crimes-persons" },
  { section_id: "ipc-103", category_id: "cat-crimes-persons" },
  { section_id: "ipc-104", category_id: "cat-crimes-persons" },
  { section_id: "ipc-105", category_id: "cat-crimes-persons" },
  { section_id: "ipc-106", category_id: "cat-crimes-persons" },
  { section_id: "ipc-299", category_id: "cat-crimes-persons" },
  { section_id: "ipc-300", category_id: "cat-crimes-persons" },
  { section_id: "ipc-301", category_id: "cat-crimes-persons" },
  { section_id: "ipc-302", category_id: "cat-crimes-persons" },
  { section_id: "ipc-303", category_id: "cat-crimes-persons" },
  { section_id: "ipc-304", category_id: "cat-crimes-persons" },
  { section_id: "ipc-304A", category_id: "cat-crimes-persons" },
  { section_id: "ipc-304B", category_id: "cat-crimes-persons" },
  { section_id: "ipc-305", category_id: "cat-crimes-persons" },
  { section_id: "ipc-306", category_id: "cat-crimes-persons" },
  { section_id: "ipc-307", category_id: "cat-crimes-persons" },
  { section_id: "ipc-307A", category_id: "cat-crimes-persons" },
  { section_id: "ipc-308", category_id: "cat-crimes-persons" },
  { section_id: "ipc-309", category_id: "cat-crimes-persons" },
  { section_id: "ipc-310", category_id: "cat-crimes-persons" },
  { section_id: "ipc-311", category_id: "cat-crimes-persons" },
  { section_id: "ipc-312", category_id: "cat-crimes-persons" },
  { section_id: "ipc-313", category_id: "cat-crimes-persons" },
  { section_id: "ipc-314", category_id: "cat-crimes-persons" },
  { section_id: "ipc-315", category_id: "cat-crimes-persons" },
  { section_id: "ipc-316", category_id: "cat-crimes-persons" },
  { section_id: "ipc-317", category_id: "cat-crimes-persons" },
  { section_id: "ipc-318", category_id: "cat-crimes-persons" },
  { section_id: "ipc-319", category_id: "cat-crimes-persons" },
  { section_id: "ipc-320", category_id: "cat-crimes-persons" },
  { section_id: "ipc-321", category_id: "cat-crimes-persons" },
  { section_id: "ipc-322", category_id: "cat-crimes-persons" },
  { section_id: "ipc-323", category_id: "cat-crimes-persons" },
  { section_id: "ipc-324", category_id: "cat-crimes-persons" },
  { section_id: "ipc-325", category_id: "cat-crimes-persons" },
  { section_id: "ipc-326", category_id: "cat-crimes-persons" },
  { section_id: "ipc-327", category_id: "cat-crimes-persons" },
  { section_id: "ipc-328", category_id: "cat-crimes-persons" },
  { section_id: "ipc-329", category_id: "cat-crimes-persons" },
  { section_id: "ipc-330", category_id: "cat-crimes-persons" },
  { section_id: "ipc-331", category_id: "cat-crimes-persons" },
  { section_id: "ipc-332", category_id: "cat-crimes-persons" },
  { section_id: "ipc-333", category_id: "cat-crimes-persons" },
  { section_id: "ipc-334", category_id: "cat-crimes-persons" },
  { section_id: "ipc-335", category_id: "cat-crimes-persons" },
  { section_id: "ipc-336", category_id: "cat-crimes-persons" },
  { section_id: "ipc-337", category_id: "cat-crimes-persons" },
  { section_id: "ipc-338", category_id: "cat-crimes-persons" },
  { section_id: "ipc-339", category_id: "cat-crimes-persons" },
  { section_id: "ipc-340", category_id: "cat-crimes-persons" },
  { section_id: "ipc-341", category_id: "cat-crimes-persons" },
  { section_id: "ipc-342", category_id: "cat-crimes-persons" },
  { section_id: "ipc-343", category_id: "cat-crimes-persons" },
  { section_id: "ipc-344", category_id: "cat-crimes-persons" },
  { section_id: "ipc-345", category_id: "cat-crimes-persons" },
  { section_id: "ipc-346", category_id: "cat-crimes-persons" },
  { section_id: "ipc-347", category_id: "cat-crimes-persons" },
  { section_id: "ipc-348", category_id: "cat-crimes-persons" },
  { section_id: "ipc-349", category_id: "cat-crimes-persons" },
  { section_id: "ipc-350", category_id: "cat-crimes-persons" },
  { section_id: "ipc-351", category_id: "cat-crimes-persons" },
  { section_id: "ipc-352", category_id: "cat-crimes-persons" },
  { section_id: "ipc-353", category_id: "cat-crimes-persons" },
  { section_id: "ipc-355", category_id: "cat-crimes-persons" },
  { section_id: "ipc-356", category_id: "cat-crimes-persons" },
  { section_id: "ipc-357", category_id: "cat-crimes-persons" },
  { section_id: "ipc-358", category_id: "cat-crimes-persons" },
  { section_id: "ipc-359", category_id: "cat-crimes-persons" },
  { section_id: "ipc-360", category_id: "cat-crimes-persons" },
  { section_id: "ipc-361", category_id: "cat-crimes-persons" },
  { section_id: "ipc-362", category_id: "cat-crimes-persons" },
  { section_id: "ipc-363", category_id: "cat-crimes-persons" },
  { section_id: "ipc-364", category_id: "cat-crimes-persons" },
  { section_id: "ipc-365", category_id: "cat-crimes-persons" },
  { section_id: "ipc-366", category_id: "cat-crimes-persons" },
  { section_id: "ipc-367", category_id: "cat-crimes-persons" },
  { section_id: "ipc-368", category_id: "cat-crimes-persons" },
  { section_id: "ipc-369", category_id: "cat-crimes-persons" },
  { section_id: "ipc-370", category_id: "cat-crimes-persons" },
  { section_id: "ipc-371", category_id: "cat-crimes-persons" },
  { section_id: "ipc-372", category_id: "cat-crimes-persons" },
  { section_id: "ipc-373", category_id: "cat-crimes-persons" },
  { section_id: "ipc-374", category_id: "cat-crimes-persons" },
  { section_id: "bns-100", category_id: "cat-crimes-persons" },
  { section_id: "bns-101", category_id: "cat-crimes-persons" },
  { section_id: "bns-102", category_id: "cat-crimes-persons" },
  { section_id: "bns-103", category_id: "cat-crimes-persons" },
  { section_id: "bns-104", category_id: "cat-crimes-persons" },
  { section_id: "bns-105", category_id: "cat-crimes-persons" },
  { section_id: "bns-106", category_id: "cat-crimes-persons" },
  { section_id: "bns-107", category_id: "cat-crimes-persons" },
  { section_id: "bns-108", category_id: "cat-crimes-persons" },
  { section_id: "bns-109", category_id: "cat-crimes-persons" },
  { section_id: "bns-110", category_id: "cat-crimes-persons" },
  { section_id: "bns-111", category_id: "cat-crimes-persons" },
  { section_id: "bns-112", category_id: "cat-crimes-persons" },
  { section_id: "bns-113", category_id: "cat-crimes-persons" },
  { section_id: "bns-114", category_id: "cat-crimes-persons" },
  { section_id: "bns-115", category_id: "cat-crimes-persons" },
  { section_id: "bns-116", category_id: "cat-crimes-persons" },
  { section_id: "bns-117", category_id: "cat-crimes-persons" },
  { section_id: "bns-118", category_id: "cat-crimes-persons" },
  { section_id: "bns-119", category_id: "cat-crimes-persons" },
  { section_id: "bns-120", category_id: "cat-crimes-persons" },
  { section_id: "bns-121", category_id: "cat-crimes-persons" },
  { section_id: "bns-122", category_id: "cat-crimes-persons" },
  { section_id: "bns-123", category_id: "cat-crimes-persons" },
  { section_id: "bns-124", category_id: "cat-crimes-persons" },
  { section_id: "bns-125", category_id: "cat-crimes-persons" },
  { section_id: "bns-126", category_id: "cat-crimes-persons" },
  { section_id: "bns-137", category_id: "cat-crimes-persons" },
  { section_id: "bns-138", category_id: "cat-crimes-persons" },
  { section_id: "bns-139", category_id: "cat-crimes-persons" },
  { section_id: "bns-140", category_id: "cat-crimes-persons" },
  { section_id: "bns-141", category_id: "cat-crimes-persons" },
  { section_id: "bns-142", category_id: "cat-crimes-persons" },
  { section_id: "bns-143", category_id: "cat-crimes-persons" },
  { section_id: "bns-144", category_id: "cat-crimes-persons" },
  { section_id: "bns-145", category_id: "cat-crimes-persons" },
  { section_id: "bns-146", category_id: "cat-crimes-persons" },
  // ── Crimes against women ──
  { section_id: "ipc-354", category_id: "cat-crimes-women" },
  { section_id: "ipc-354A", category_id: "cat-crimes-women" },
  { section_id: "ipc-354B", category_id: "cat-crimes-women" },
  { section_id: "ipc-354C", category_id: "cat-crimes-women" },
  { section_id: "ipc-354D", category_id: "cat-crimes-women" },
  { section_id: "ipc-375", category_id: "cat-crimes-women" },
  { section_id: "ipc-376", category_id: "cat-crimes-women" },
  { section_id: "ipc-376A", category_id: "cat-crimes-women" },
  { section_id: "ipc-376B", category_id: "cat-crimes-women" },
  { section_id: "ipc-376C", category_id: "cat-crimes-women" },
  { section_id: "ipc-376D", category_id: "cat-crimes-women" },
  { section_id: "ipc-493", category_id: "cat-crimes-women" },
  { section_id: "ipc-494", category_id: "cat-crimes-women" },
  { section_id: "ipc-495", category_id: "cat-crimes-women" },
  { section_id: "ipc-496", category_id: "cat-crimes-women" },
  { section_id: "ipc-497", category_id: "cat-crimes-women" },
  { section_id: "ipc-498", category_id: "cat-crimes-women" },
  { section_id: "ipc-498A", category_id: "cat-crimes-women" },
  { section_id: "ipc-509", category_id: "cat-crimes-women" },
  { section_id: "bns-63", category_id: "cat-crimes-women" },
  { section_id: "bns-85", category_id: "cat-crimes-women" },
  { section_id: "bns-86", category_id: "cat-crimes-women" },
  { section_id: "bns-87", category_id: "cat-crimes-women" },
  { section_id: "bns-127", category_id: "cat-crimes-women" },
  { section_id: "bns-128", category_id: "cat-crimes-women" },
  { section_id: "bns-129", category_id: "cat-crimes-women" },
  { section_id: "bns-130", category_id: "cat-crimes-women" },
  { section_id: "bns-131", category_id: "cat-crimes-women" },
  { section_id: "bns-132", category_id: "cat-crimes-women" },
  { section_id: "bns-133", category_id: "cat-crimes-women" },
  { section_id: "bns-134", category_id: "cat-crimes-women" },
  { section_id: "bns-135", category_id: "cat-crimes-women" },
  { section_id: "bns-136", category_id: "cat-crimes-women" },
  { section_id: "bns-166", category_id: "cat-crimes-women" },
  { section_id: "bns-167", category_id: "cat-crimes-women" },
  { section_id: "bns-168", category_id: "cat-crimes-women" },
  { section_id: "bns-247", category_id: "cat-crimes-women" },
  { section_id: "bns-354", category_id: "cat-crimes-women" },
  { section_id: "bns-355", category_id: "cat-crimes-women" },
  // ── Crimes against property ──
  { section_id: "ipc-378", category_id: "cat-crimes-property" },
  { section_id: "ipc-379", category_id: "cat-crimes-property" },
  { section_id: "ipc-380", category_id: "cat-crimes-property" },
  { section_id: "ipc-381", category_id: "cat-crimes-property" },
  { section_id: "ipc-382", category_id: "cat-crimes-property" },
  { section_id: "ipc-383", category_id: "cat-crimes-property" },
  { section_id: "ipc-384", category_id: "cat-crimes-property" },
  { section_id: "ipc-385", category_id: "cat-crimes-property" },
  { section_id: "ipc-386", category_id: "cat-crimes-property" },
  { section_id: "ipc-387", category_id: "cat-crimes-property" },
  { section_id: "ipc-388", category_id: "cat-crimes-property" },
  { section_id: "ipc-389", category_id: "cat-crimes-property" },
  { section_id: "ipc-390", category_id: "cat-crimes-property" },
  { section_id: "ipc-391", category_id: "cat-crimes-property" },
  { section_id: "ipc-392", category_id: "cat-crimes-property" },
  { section_id: "ipc-393", category_id: "cat-crimes-property" },
  { section_id: "ipc-394", category_id: "cat-crimes-property" },
  { section_id: "ipc-395", category_id: "cat-crimes-property" },
  { section_id: "ipc-396", category_id: "cat-crimes-property" },
  { section_id: "ipc-397", category_id: "cat-crimes-property" },
  { section_id: "ipc-398", category_id: "cat-crimes-property" },
  { section_id: "ipc-399", category_id: "cat-crimes-property" },
  { section_id: "ipc-400", category_id: "cat-crimes-property" },
  { section_id: "ipc-401", category_id: "cat-crimes-property" },
  { section_id: "ipc-402", category_id: "cat-crimes-property" },
  { section_id: "ipc-403", category_id: "cat-crimes-property" },
  { section_id: "ipc-404", category_id: "cat-crimes-property" },
  { section_id: "ipc-405", category_id: "cat-crimes-property" },
  { section_id: "ipc-406", category_id: "cat-crimes-property" },
  { section_id: "ipc-407", category_id: "cat-crimes-property" },
  { section_id: "ipc-408", category_id: "cat-crimes-property" },
  { section_id: "ipc-409", category_id: "cat-crimes-property" },
  { section_id: "ipc-410", category_id: "cat-crimes-property" },
  { section_id: "ipc-411", category_id: "cat-crimes-property" },
  { section_id: "ipc-412", category_id: "cat-crimes-property" },
  { section_id: "ipc-413", category_id: "cat-crimes-property" },
  { section_id: "ipc-414", category_id: "cat-crimes-property" },
  { section_id: "ipc-415", category_id: "cat-crimes-property" },
  { section_id: "ipc-416", category_id: "cat-crimes-property" },
  { section_id: "ipc-417", category_id: "cat-crimes-property" },
  { section_id: "ipc-418", category_id: "cat-crimes-property" },
  { section_id: "ipc-419", category_id: "cat-crimes-property" },
  { section_id: "ipc-420", category_id: "cat-crimes-property" },
  { section_id: "ipc-421", category_id: "cat-crimes-property" },
  { section_id: "ipc-422", category_id: "cat-crimes-property" },
  { section_id: "ipc-423", category_id: "cat-crimes-property" },
  { section_id: "ipc-424", category_id: "cat-crimes-property" },
  { section_id: "ipc-425", category_id: "cat-crimes-property" },
  { section_id: "ipc-426", category_id: "cat-crimes-property" },
  { section_id: "ipc-427", category_id: "cat-crimes-property" },
  { section_id: "ipc-428", category_id: "cat-crimes-property" },
  { section_id: "ipc-429", category_id: "cat-crimes-property" },
  { section_id: "ipc-430", category_id: "cat-crimes-property" },
  { section_id: "ipc-431", category_id: "cat-crimes-property" },
  { section_id: "ipc-432", category_id: "cat-crimes-property" },
  { section_id: "ipc-433", category_id: "cat-crimes-property" },
  { section_id: "ipc-434", category_id: "cat-crimes-property" },
  { section_id: "ipc-435", category_id: "cat-crimes-property" },
  { section_id: "ipc-436", category_id: "cat-crimes-property" },
  { section_id: "ipc-437", category_id: "cat-crimes-property" },
  { section_id: "ipc-438", category_id: "cat-crimes-property" },
  { section_id: "ipc-439", category_id: "cat-crimes-property" },
  { section_id: "ipc-440", category_id: "cat-crimes-property" },
  { section_id: "ipc-441", category_id: "cat-crimes-property" },
  { section_id: "ipc-442", category_id: "cat-crimes-property" },
  { section_id: "ipc-443", category_id: "cat-crimes-property" },
  { section_id: "ipc-444", category_id: "cat-crimes-property" },
  { section_id: "ipc-445", category_id: "cat-crimes-property" },
  { section_id: "ipc-446", category_id: "cat-crimes-property" },
  { section_id: "ipc-447", category_id: "cat-crimes-property" },
  { section_id: "ipc-448", category_id: "cat-crimes-property" },
  { section_id: "ipc-449", category_id: "cat-crimes-property" },
  { section_id: "ipc-450", category_id: "cat-crimes-property" },
  { section_id: "ipc-451", category_id: "cat-crimes-property" },
  { section_id: "ipc-452", category_id: "cat-crimes-property" },
  { section_id: "ipc-453", category_id: "cat-crimes-property" },
  { section_id: "ipc-454", category_id: "cat-crimes-property" },
  { section_id: "ipc-455", category_id: "cat-crimes-property" },
  { section_id: "ipc-456", category_id: "cat-crimes-property" },
  { section_id: "ipc-457", category_id: "cat-crimes-property" },
  { section_id: "ipc-458", category_id: "cat-crimes-property" },
  { section_id: "ipc-459", category_id: "cat-crimes-property" },
  { section_id: "ipc-460", category_id: "cat-crimes-property" },
  { section_id: "ipc-461", category_id: "cat-crimes-property" },
  { section_id: "ipc-462", category_id: "cat-crimes-property" },
  { section_id: "bns-201", category_id: "cat-crimes-property" },
  { section_id: "bns-202", category_id: "cat-crimes-property" },
  { section_id: "bns-203", category_id: "cat-crimes-property" },
  { section_id: "bns-204", category_id: "cat-crimes-property" },
  { section_id: "bns-205", category_id: "cat-crimes-property" },
  { section_id: "bns-206", category_id: "cat-crimes-property" },
  { section_id: "bns-207", category_id: "cat-crimes-property" },
  { section_id: "bns-208", category_id: "cat-crimes-property" },
  { section_id: "bns-209", category_id: "cat-crimes-property" },
  { section_id: "bns-210", category_id: "cat-crimes-property" },
  { section_id: "bns-211", category_id: "cat-crimes-property" },
  { section_id: "bns-212", category_id: "cat-crimes-property" },
  { section_id: "bns-213", category_id: "cat-crimes-property" },
  { section_id: "bns-214", category_id: "cat-crimes-property" },
  { section_id: "bns-215", category_id: "cat-crimes-property" },
  { section_id: "bns-216", category_id: "cat-crimes-property" },
  { section_id: "bns-217", category_id: "cat-crimes-property" },
  { section_id: "bns-218", category_id: "cat-crimes-property" },
  { section_id: "bns-219", category_id: "cat-crimes-property" },
  { section_id: "bns-220", category_id: "cat-crimes-property" },
  { section_id: "bns-303", category_id: "cat-crimes-property" },
  { section_id: "bns-304", category_id: "cat-crimes-property" },
  { section_id: "bns-305", category_id: "cat-crimes-property" },
  { section_id: "bns-306", category_id: "cat-crimes-property" },
  // ── Document crimes ──
  { section_id: "ipc-463", category_id: "cat-crimes-documents" },
  { section_id: "ipc-464", category_id: "cat-crimes-documents" },
  { section_id: "ipc-465", category_id: "cat-crimes-documents" },
  { section_id: "ipc-466", category_id: "cat-crimes-documents" },
  { section_id: "ipc-467", category_id: "cat-crimes-documents" },
  { section_id: "ipc-468", category_id: "cat-crimes-documents" },
  { section_id: "ipc-469", category_id: "cat-crimes-documents" },
  { section_id: "ipc-470", category_id: "cat-crimes-documents" },
  { section_id: "ipc-471", category_id: "cat-crimes-documents" },
  { section_id: "ipc-472", category_id: "cat-crimes-documents" },
  { section_id: "ipc-473", category_id: "cat-crimes-documents" },
  { section_id: "ipc-474", category_id: "cat-crimes-documents" },
  { section_id: "ipc-475", category_id: "cat-crimes-documents" },
  { section_id: "ipc-476", category_id: "cat-crimes-documents" },
  { section_id: "ipc-477", category_id: "cat-crimes-documents" },
  { section_id: "ipc-477A", category_id: "cat-crimes-documents" },
  { section_id: "ipc-478", category_id: "cat-crimes-documents" },
  { section_id: "ipc-479", category_id: "cat-crimes-documents" },
  { section_id: "ipc-480", category_id: "cat-crimes-documents" },
  { section_id: "ipc-481", category_id: "cat-crimes-documents" },
  { section_id: "ipc-482", category_id: "cat-crimes-documents" },
  { section_id: "ipc-483", category_id: "cat-crimes-documents" },
  { section_id: "ipc-484", category_id: "cat-crimes-documents" },
  { section_id: "ipc-485", category_id: "cat-crimes-documents" },
  { section_id: "ipc-486", category_id: "cat-crimes-documents" },
  { section_id: "ipc-487", category_id: "cat-crimes-documents" },
  { section_id: "ipc-488", category_id: "cat-crimes-documents" },
  { section_id: "ipc-489", category_id: "cat-crimes-documents" },
  { section_id: "ipc-489A", category_id: "cat-crimes-documents" },
  { section_id: "ipc-489B", category_id: "cat-crimes-documents" },
  { section_id: "ipc-489C", category_id: "cat-cyber-digital" },
  { section_id: "ipc-489D", category_id: "cat-cyber-digital" },
  { section_id: "ipc-489E", category_id: "cat-cyber-digital" },
  { section_id: "ipc-489F", category_id: "cat-cyber-digital" },
  { section_id: "bns-226", category_id: "cat-crimes-documents" },
  { section_id: "bns-227", category_id: "cat-crimes-documents" },
  { section_id: "bns-228", category_id: "cat-crimes-documents" },
  { section_id: "bns-229", category_id: "cat-crimes-documents" },
  { section_id: "bns-230", category_id: "cat-crimes-documents" },
  { section_id: "bns-231", category_id: "cat-crimes-documents" },
  { section_id: "bns-232", category_id: "cat-crimes-documents" },
  { section_id: "bns-233", category_id: "cat-crimes-documents" },
  { section_id: "bns-234", category_id: "cat-crimes-documents" },
  { section_id: "bns-235", category_id: "cat-crimes-documents" },
  { section_id: "bns-236", category_id: "cat-crimes-documents" },
  { section_id: "bns-237", category_id: "cat-crimes-documents" },
  { section_id: "bns-238", category_id: "cat-crimes-documents" },
  { section_id: "bns-239", category_id: "cat-crimes-documents" },
  { section_id: "bns-240", category_id: "cat-crimes-documents" },
  { section_id: "bns-241", category_id: "cat-crimes-documents" },
  { section_id: "bns-242", category_id: "cat-crimes-documents" },
  { section_id: "bns-243", category_id: "cat-crimes-documents" },
  // ── Reputation crimes ──
  { section_id: "ipc-499", category_id: "cat-crimes-reputation" },
  { section_id: "ipc-500", category_id: "cat-crimes-reputation" },
  { section_id: "ipc-501", category_id: "cat-crimes-reputation" },
  { section_id: "ipc-502", category_id: "cat-crimes-reputation" },
  { section_id: "ipc-503", category_id: "cat-crimes-reputation" },
  { section_id: "ipc-504", category_id: "cat-crimes-reputation" },
  { section_id: "ipc-505", category_id: "cat-crimes-reputation" },
  { section_id: "ipc-506", category_id: "cat-crimes-reputation" },
  { section_id: "ipc-507", category_id: "cat-crimes-reputation" },
  { section_id: "ipc-508", category_id: "cat-crimes-reputation" },
  { section_id: "ipc-510", category_id: "cat-crimes-reputation" },
  { section_id: "bns-249", category_id: "cat-crimes-reputation" },
  { section_id: "bns-250", category_id: "cat-crimes-reputation" },
  { section_id: "bns-251", category_id: "cat-crimes-reputation" },
  { section_id: "bns-252", category_id: "cat-crimes-reputation" },
  { section_id: "bns-253", category_id: "cat-crimes-reputation" },
  { section_id: "bns-254", category_id: "cat-crimes-reputation" },
  { section_id: "bns-255", category_id: "cat-crimes-reputation" },
  { section_id: "bns-256", category_id: "cat-crimes-reputation" },
  { section_id: "bns-257", category_id: "cat-crimes-reputation" },
  { section_id: "bns-351", category_id: "cat-crimes-reputation" },
  { section_id: "bns-352", category_id: "cat-crimes-reputation" },
  { section_id: "bns-353", category_id: "cat-crimes-reputation" },
  { section_id: "bns-356", category_id: "cat-crimes-reputation" },
  { section_id: "bns-357", category_id: "cat-crimes-reputation" },
];

const now = "2025-01-01T00:00:00.000Z";

function buildSearchVector(s: { title: string; keywords: string[]; aliases: string[] }): string {
  return [s.title, ...s.keywords, ...s.aliases].join(" ").toLowerCase();
}

function enrichSection(raw: (typeof ipcSectionsPart1)[number]): Section {
  return {
    ...raw,
    search_vector: buildSearchVector(raw),
    created_at: now,
    updated_at: now,
  };
}

const allSections: Section[] = [
  ...ipcSectionsPart1.map(enrichSection),
  ...ipcSectionsPart2.map(enrichSection),
  ...ipcSectionsPart3.map(enrichSection),
  ...bnsSectionsPart1.map(enrichSection),
  ...bnsSectionsPart2.map(enrichSection),
  ...bnsSectionsPart3.map(enrichSection),
];

const sectionMap = new Map<string, Section>(allSections.map((s) => [s.id, s]));

const sectionRelationships: SectionRelationship[] = rawRelationships.map((r) => ({
  ...r,
  created_at: now,
  source_section: sectionMap.get(r.source_section_id),
  target_section: sectionMap.get(r.target_section_id),
}));

const examples: Example[] = rawExamples.map((ex) => ({
  ...ex,
  created_at: now,
}));

const sectionCategoryMap = new Map<string, string[]>();
for (const sc of sectionCategories) {
  const existing = sectionCategoryMap.get(sc.section_id) ?? [];
  existing.push(sc.category_id);
  sectionCategoryMap.set(sc.section_id, existing);
}

const examplesBySection = new Map<string, Example[]>();
for (const ex of examples) {
  const existing = examplesBySection.get(ex.section_id) ?? [];
  existing.push(ex);
  examplesBySection.set(ex.section_id, existing);
}

const relationshipsBySource = new Map<string, SectionRelationship[]>();
const relationshipsByTarget = new Map<string, SectionRelationship[]>();
for (const rel of sectionRelationships) {
  const srcList = relationshipsBySource.get(rel.source_section_id) ?? [];
  srcList.push(rel);
  relationshipsBySource.set(rel.source_section_id, srcList);
  const tgtList = relationshipsByTarget.get(rel.target_section_id) ?? [];
  tgtList.push(rel);
  relationshipsByTarget.set(rel.target_section_id, tgtList);
}

const searchIndex = new Map<string, Set<string>>();
const sectionNumberIndex = new Map<string, string>();
const titleLowerIndex = new Map<string, string>();

function tokenizeForIndex(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length >= 2);
}

for (const section of allSections) {
  const sectionId = section.id;
  const numKey = section.section_number.toLowerCase();
  sectionNumberIndex.set(numKey, sectionId);
  titleLowerIndex.set(section.title.toLowerCase(), sectionId);

  const tokens = new Set<string>();
  for (const token of tokenizeForIndex(section.title)) tokens.add(token);
  for (const kw of section.keywords) {
    for (const token of tokenizeForIndex(kw)) tokens.add(token);
  }
  for (const alias of section.aliases) {
    for (const token of tokenizeForIndex(alias)) tokens.add(token);
  }

  for (const token of tokens) {
    let set = searchIndex.get(token);
    if (!set) {
      set = new Set();
      searchIndex.set(token, set);
    }
    set.add(sectionId);
  }
}

export function getActs(): Act[] {
  return acts;
}

export function getSections(actId?: string): Section[] {
  if (!actId) return allSections;
  return allSections.filter((s) => s.act_id === actId);
}

export function getSectionsCount(actId?: string): number {
  if (!actId) return allSections.length;
  return allSections.filter((s) => s.act_id === actId).length;
}

export function getSectionsPaginated(actId: string, page: number, pageSize: number = 30): { sections: Section[]; totalPages: number; total: number } {
  const filtered = allSections.filter((s) => s.act_id === actId);
  const total = filtered.length;
  const totalPages = Math.ceil(total / pageSize);
  const safePage = Math.max(1, Math.min(page, totalPages));
  const start = (safePage - 1) * pageSize;
  return { sections: filtered.slice(start, start + pageSize), totalPages, total };
}

export function getSectionById(id: string): Section | undefined {
  return sectionMap.get(id);
}

export function getSectionByActAndNumber(actShortName: string, sectionNumber: string): Section | undefined {
  const act = acts.find((a) => a.short_name.toUpperCase() === actShortName.toUpperCase());
  if (!act) return undefined;
  return allSections.find((s) => s.act_id === act.id && s.section_number === sectionNumber);
}

export function getCategories(): Category[] {
  return categories;
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getSectionsByCategory(categoryId: string): Section[] {
  const sectionIds = sectionCategories
    .filter((sc) => sc.category_id === categoryId)
    .map((sc) => sc.section_id);
  return sectionIds.map((id) => sectionMap.get(id)).filter((s): s is Section => s !== undefined);
}

export function getSectionsByCategoryAndAct(categoryId: string, actId: string): Section[] {
  const sectionIds = sectionCategories
    .filter((sc) => sc.category_id === categoryId && sc.section_id.startsWith(actId === "act-ipc" ? "ipc-" : "bns-"))
    .map((sc) => sc.section_id);
  return sectionIds.map((id) => sectionMap.get(id)).filter((s): s is Section => s !== undefined);
}

export function getSectionRelationships(sourceSectionId?: string, targetSectionId?: string): SectionRelationship[] {
  if (sourceSectionId && targetSectionId) {
    return sectionRelationships.filter(
      (r) => r.source_section_id === sourceSectionId && r.target_section_id === targetSectionId,
    );
  }
  if (sourceSectionId) {
    return relationshipsBySource.get(sourceSectionId) ?? [];
  }
  if (targetSectionId) {
    return relationshipsByTarget.get(targetSectionId) ?? [];
  }
  return sectionRelationships;
}

export function getRelationshipsForSection(sectionId: string): SectionRelationship[] {
  const asSource = relationshipsBySource.get(sectionId) ?? [];
  const asTarget = relationshipsByTarget.get(sectionId) ?? [];
  return [...asSource, ...asTarget];
}

export function getExamplesForSection(sectionId: string): Example[] {
  return examplesBySection.get(sectionId) ?? [];
}

export function searchSections(query: string, filters?: SearchFilters): SearchResult[] {
  const normalisedQuery = query.toLowerCase().trim();
  if (!normalisedQuery) return [];

  const queryTokens = tokenizeForIndex(normalisedQuery);
  const results: SearchResult[] = [];
  const seen = new Set<string>();

  // Exact number match (highest priority)
  const exactNum = sectionNumberIndex.get(normalisedQuery);
  if (exactNum) {
    const section = sectionMap.get(exactNum);
    if (section) {
      if (matchesFilters(section, filters)) {
        results.push({ section, relevance: "exact_number", highlight: normalisedQuery });
        seen.add(exactNum);
      }
    }
  }

  // Exact title match
  const exactTitle = titleLowerIndex.get(normalisedQuery);
  if (exactTitle && !seen.has(exactTitle)) {
    const section = sectionMap.get(exactTitle);
    if (section && matchesFilters(section, filters)) {
      results.push({ section, relevance: "exact_title", highlight: normalisedQuery });
      seen.add(exactTitle);
    }
  }

  // Token-based index lookup for title/keyword matches
  if (queryTokens.length > 0) {
    const candidateIds = new Map<string, number>();
    for (const token of queryTokens) {
      const ids = searchIndex.get(token);
      if (ids) {
        for (const id of ids) {
          if (!seen.has(id)) {
            candidateIds.set(id, (candidateIds.get(id) ?? 0) + 1);
          }
        }
      }
    }

    // Sort candidates by match count descending, take top 50 for text scanning
    const candidates = [...candidateIds.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 50);

    for (const [id] of candidates) {
      const section = sectionMap.get(id);
      if (!section || seen.has(id)) continue;
      if (!matchesFilters(section, filters)) continue;

      const titleLower = section.title.toLowerCase();
      if (titleLower.includes(normalisedQuery)) {
        results.push({ section, relevance: "title_match", highlight: normalisedQuery });
        seen.add(id);
        continue;
      }

      const q = normalisedQuery;
      if (section.keywords.some((k) => k.toLowerCase().includes(q))) {
        results.push({ section, relevance: "keyword_match", highlight: normalisedQuery });
        seen.add(id);
        continue;
      }

      // Only scan official_text for top candidates
      if (
        section.official_text.toLowerCase().includes(q) ||
        (section.simplified_explanation?.toLowerCase().includes(q) ?? false)
      ) {
        results.push({ section, relevance: "text_match", highlight: normalisedQuery });
        seen.add(id);
      }
    }
  }

  const priority: Record<SearchResult["relevance"], number> = {
    exact_number: 0,
    exact_title: 1,
    title_match: 2,
    keyword_match: 3,
    text_match: 4,
  };

  results.sort((a, b) => priority[a.relevance] - priority[b.relevance]);
  return results;
}

function matchesFilters(section: Section, filters?: SearchFilters): boolean {
  if (filters?.act) {
    const act = acts.find((a) => a.id === section.act_id);
    if (!act || act.short_name.toLowerCase() !== filters.act.toLowerCase()) return false;
  }
  if (filters?.category) {
    const catIds = sectionCategoryMap.get(section.id) ?? [];
    const cat = categories.find((c) => c.slug === filters.category);
    if (!cat || !catIds.includes(cat.id)) return false;
  }
  return true;
}

export function getPopularSections(): Section[] {
  const popularityOrder = [
    "ipc-420", "ipc-302", "ipc-376", "ipc-375", "ipc-300", "ipc-299", "ipc-378",
    "ipc-304A", "ipc-498A", "ipc-354", "ipc-376D", "ipc-326", "ipc-395", "ipc-406",
    "ipc-120A", "ipc-34", "ipc-141", "ipc-506", "ipc-463", "ipc-499", "ipc-354D",
    "bns-103", "bns-166", "bns-208", "bns-187", "bns-114", "bns-101", "bns-247",
  ];
  return popularityOrder
    .map((id) => sectionMap.get(id))
    .filter((s): s is Section => s !== undefined);
}

export function getRelationshipBetweenSections(sourceId: string, targetId: string): SectionRelationship | undefined {
  return sectionRelationships.find(
    (r) => r.source_section_id === sourceId && r.target_section_id === targetId
  );
}

export function getCandidateSections(query: string): Section[] {
  const tokens = tokenizeForIndex(query.toLowerCase().trim());
  if (tokens.length === 0) return allSections;

  const candidateIds = new Map<string, number>();
  for (const token of tokens) {
    const ids = searchIndex.get(token);
    if (ids) {
      for (const id of ids) {
        candidateIds.set(id, (candidateIds.get(id) ?? 0) + 1);
      }
    }
  }

  const topIds = [...candidateIds.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 200)
    .map(([id]) => id);

  if (topIds.length === 0) return allSections;
  return topIds.map((id) => sectionMap.get(id)).filter((s): s is Section => s !== undefined);
}
