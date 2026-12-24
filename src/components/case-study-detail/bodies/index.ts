import type { ComponentType } from "react";

import type { TCaseStudySlug } from "@/data/caseStudies";

import { BuildingsRefuseToComeBack } from "@/components/case-study-detail/bodies/BuildingsRefuseToComeBack";
import { DataLayerNewEntity } from "@/components/case-study-detail/bodies/DataLayerNewEntity";
import { ThatsAWrapOnMyEditingEra } from "@/components/case-study-detail/bodies/ThatsAWrapOnMyEditingEra";
import { NewMemberOnTheMap } from "@/components/case-study-detail/bodies/NewMemberOnTheMap";
import { NewKidAtSchool } from "@/components/case-study-detail/bodies/NewKidAtSchool";

export const caseStudyBodies: Record<TCaseStudySlug, ComponentType> = {
  "data-layer-new-entity": DataLayerNewEntity,
  "new-member-on-the-map": NewMemberOnTheMap,
  "buildings-refuse-to-come-back": BuildingsRefuseToComeBack,
  "new-kid-at-school": NewKidAtSchool,
  "thats-a-wrap-on-my-editing-era": ThatsAWrapOnMyEditingEra,
};
