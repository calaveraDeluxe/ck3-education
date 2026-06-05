S = Program

Program = _nl @Statements _nl

Statements = Statement|.., _nl|

Statement = left:StatementLeftSide _ operator:StatementOperator _ right:StatementRightSide
  { return {type: "Statement", left, right, operator} }

StatementOperator = "?=" / "!=" / ">=" / "<=" / "=" / ">" / "<" 


StatementLeftSide = ScopeAccess / Weight / Name

StatementRightSide = String / PrimitiveScope / ScopeAccess / Name / StatementBody

Name = parts:(first:(NameLiteralStart / NameSubstitution) rest:(NameLiteralInside / NameSubstitution)*
  { rest.unshift(first); return rest })
  { return {type: "Name", parts} }
  
NameLiteralStart = name:$([a-z]i [a-z0-9_.]i*)
  {  return {type: "NameLiteral", name} }

NameLiteralInside = name:$([a-z0-9_.]i+)
  {  return {type: "NameLiteral", name} }

NameSubstitution = "$" name:$[a-z_]i+ "$"
  {  return {type: "NameSubstitution", name} }
  
ScopeAccess = ScopeSource ":" Name

ScopeSource = Name

Weight = weight:Number { return {type: "Weight", weight} }

StatementBody = "{" _nl statements:Statements _nl "}"
  { return statements }

PrimitiveScope = Number / Boolean

Number = Decimal / Integer

Integer = ([+-])?[0-9]+ { return parseInt(text()) }

Decimal = ([+-])?[0-9]+ "." [0-9]+ { return parseFloat(text()) }

Boolean = @$("yes" / "no") & (__ / !.)

String = '"' [^"\n]* '"'

Comment = "#" [^\n]*

_ = ([ \t] / Comment)*

__ = ([ \t] / Comment)+

_nl = ([ \t\n] / Comment)*

__nl = ([ \t\n] / Comment)+

_nl_comment = _ "#" [^\n]* [\n]? _ / _nl
