let
    Site = "https://your-site.com/rates",
    Key = "a-secret-of-your-own-16-plus",
    Source = Json.Document(Web.Contents(
        "https://crystalballmarkets.com/markets/api/v1/rates.json",
        [Query = [site = Site], Headers = [#"X-Site-Key" = Key]]
    )),
    Rates = Source[data][rates],
    Table = Record.ToTable(Rates),
    Expanded = Table.ExpandRecordColumn(Table, "Value", {"rate", "source", "time"}),
    Renamed = Table.RenameColumns(Expanded, {{"Name", "code"}}),
    Typed = Table.TransformColumnTypes(Renamed, {{"rate", type number}, {"time", type datetimezone}})
in
    Typed
