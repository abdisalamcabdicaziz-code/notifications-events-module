export const PlatformEvents = {
  MembershipJoined: "membership.joined",
  EventRsvped: "event.rsvped",
} as const;

export interface MembershipJoinedPayload {
  communityId: string;
  communityName: string;
  userId: string;
  displayName: string;
}
