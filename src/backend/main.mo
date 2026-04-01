import Array "mo:base/Array";

actor {
  type Submission = {
    name : Text;
    link : Text;
  };

  stable var submissions : [Submission] = [];

  public func addSubmission(name : Text, link : Text) : async () {
    submissions := Array.append(submissions, [{ name; link }]);
  };

  public query func getSubmissions() : async [Submission] {
    submissions
  };
}
