import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Array "mo:core/Array";
import Map "mo:core/Map";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Nat "mo:core/Nat";

actor {
  type GameId = Nat;
  type Platform = {
    #PC;
    #Mobile;
    #Both;
  };

  type Game = {
    id : GameId;
    title : Text;
    description : Text;
    genre : Text;
    platform : Platform;
    isNew : Bool;
    isFeatured : Bool;
  };

  module Game {
    public func compare(game1 : Game, game2 : Game) : Order.Order {
      Nat.compare(game1.id, game2.id);
    };
  };

  let games = Map.empty<GameId, Game>();
  var nextGameId = 0;

  func getGameInternal(gameId : GameId) : Game {
    switch (games.get(gameId)) {
      case (null) { Runtime.trap("Game with id " # gameId.toText() # " does not exist.") };
      case (?game) { game };
    };
  };

  public shared ({ caller }) func addGame(game : Game) : async GameId {
    let gameId = nextGameId;
    nextGameId += 1;
    let newGame : Game = {
      game with
      id = gameId;
    };
    games.add(gameId, newGame);
    gameId;
  };

  public query ({ caller }) func getGame(gameId : GameId) : async Game {
    getGameInternal(gameId);
  };

  public query ({ caller }) func listAllGames() : async [Game] {
    games.values().toArray().sort();
  };

  public query ({ caller }) func listGamesByPlatform(platform : Platform) : async [Game] {
    games.values().toArray().filter(
      func(game) { game.platform == platform }
    );
  };

  public query ({ caller }) func listGamesByGenre(genre : Text) : async [Game] {
    games.values().toArray().filter(
      func(game) { Text.equal(game.genre, genre) }
    );
  };

  public query ({ caller }) func getFeaturedGames() : async [Game] {
    games.values().toArray().filter(
      func(game) { game.isFeatured }
    );
  };

  public query ({ caller }) func searchGamesByTitle(keyword : Text) : async [Game] {
    games.values().toArray().filter(
      func(game) { game.title.contains(#text keyword) }
    );
  };
};
