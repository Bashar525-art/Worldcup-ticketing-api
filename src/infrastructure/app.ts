import { Hono } from 'hono'
import homeRouter from './routes/home';
import matchsRouter from './routes/matchs';
import { HTTPException} from 'hono/http-exception'
import ticketsRouter from './routes/tickets';
import citiesRouter from './routes/cities';
import countriesRouter from './routes/countries';
import stadiumsRouter from './routes/stadiums';
import teamsRouter from './routes/teams';


export const app = new Hono()


app.onError((error, c) => {
  
  if (error instanceof HTTPException) {
    return c.json({
      success: false, 
      error: error.message,
    },error.status); 
  }
  return c.json({ success: false, error: "Erreur serveur" } )
})
 
app.route("/matchs", matchsRouter);
//2 Branche les nouvelles routes
app.route("/cities", citiesRouter);
app.route("/countries", countriesRouter);
app.route("/teams", teamsRouter);

app.route("/", homeRouter);
app.route("/stadiums", stadiumsRouter);
app.route("/tickets",ticketsRouter);
