// @ts-check
// Seat numbers written to the .pdb hand log (Player.Seat, Game.Dealerpos,
// Hand.Dealer/Sb/Bb_Seat, Seat_<n>_*, Action.Seat).
//
// Parity with the official clients: ClientThread::MapPlayerDataList (upstream
// src/net/clientthread.cpp) renumbers the players at every game start so that
// the local player is player 0, and Log writes getMyID() + 1 everywhere. The
// local player is therefore always Seat 1 in a desktop/QML log, the others
// following in table order. A spectator has no seat of his own: the server
// order is kept (identity mapping), exactly as upstream.
//
// seats : the frozen table order (S.seats, server player ids)
// myId  : the local player's id
// pid   : the player whose log seat is wanted
// Returns 1..seats.length, or 0 when pid is not seated.
export function logSeatOf(seats, myId, pid) {
  const n = seats.length;
  const i = seats.indexOf(pid);
  if (i < 0) return 0;
  const me = seats.indexOf(myId);
  if (me < 0) return i + 1;
  return ((i - me + n) % n) + 1;
}
