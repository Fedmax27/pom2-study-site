/* 10.10 Physical Activity Prescription · copied classmate questions (lite mode). Spec: qbank/WRITING.md §0 */
(function () {
  const L = "w10-physical-activity";
  // SKIPPED (pairing/unkeyed/free): new-msk-Q64, new-msk-Q65
  // note: LETTER REF; FLAG: The bank gives the letter with no written rationale. Reason it out from the week’s material rather than taking the letter on faith.; FLAG: The source gave the letter and no reasoning. This explanation is reasoned from 10 - Physical Activity Prescription , not transcribed from an answer key. Check it against the lecture before relying on it.
  Q2.sata({ id: "m10-physical-activity-01", lec: L, ref: "#case", src: ["hippo-msk-Q45"],
    q: "How does physical activity affect the cardiovascular system? Check all that are correct.",
    options: ["Increases oxygen uptake", "Decreases blood pressure during exercise", "Increases blood viscosity", "Improves endothelial function"],
    a: [0, 3], why: "From 10 - Physical Activity Prescription. The lecture lists the cardiovascular benefits of regular activity: ↑ oxygen uptake, ↑ oxygen utilization, ↑ endothelial function, ↑ plasma volume and ↓ blood viscosity, with ↑ stroke volume, ↓ resting heart rate and ↓ blood pressure on the heart side. “Increases oxygen uptake”, “Improves endothelial function” are on that list verbatim. “Decreases blood pressure during exercise” fails on the word during : the ↓ BP is a chronic training effect. Acutely, blood pressure rises with exertion, which is why the notes require BP under 180/100 before starting and warn that strenuous resistance work can push LV pressure over 300 mmHg. “Increases blood viscosity” is the reverse of the lecture: viscosity falls." });

  Q2.sba({ id: "m10-physical-activity-02", lec: L, ref: "#case", src: ["hippo-msk-Q46"],
    q: "Akbar is a 56 year old patient interested in adding physical activity to his lifestyle. He comes to you for advice because he is fairly sedentary and has a history of hypertension, with average readings of 185/100. Which of the following would you NOT recommend?",
    options: ["Isometric exercises", "An ACE inhibitor", "Prolonged warmup and cool-down", "At least one rest day per week", "Calcium channel blockers"],
    a: 0, why: "ACE inhibitor or calcium channel blocker will help control Akbar’s hypertension to make exercise safe. Including a warmup of 15minutes and a cool-down of 10minutes is an important consideration for patients with hypertension. One rest day per week will help Akbar avoid injury. Isometric exercises, overhead exercises and supine exercises are not recommended for patients with hypertension." });

})();
